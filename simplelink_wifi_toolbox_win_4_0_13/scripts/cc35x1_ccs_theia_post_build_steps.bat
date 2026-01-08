@echo off
setlocal enabledelayedexpansion

REM Display help if requested or no arguments provided
if "%1"=="--help" goto :help
if "%1"=="-h" goto :help
if "%1"=="/?" goto :help
if "%1"=="" goto :help
goto :main

:help
echo.
echo TI SimpleLink WiFi Toolbox Image Builder Script
echo =============================================
echo.
echo This script automates the process of building and signing images for TI SimpleLink devices.
echo.
echo Usage:
echo   %~n0 [SDK_DIR] [SYSCONFIG_ARTIFACT] [BUILD_DIR] [BUILD_ARTIFACT] [TOOLBOX_PATH]
echo.
echo Parameters:
echo   SDK_DIR            Path to the SDK installation directory
echo   SYSCONFIG_ARTIFACT Path to the SysConfig output directory
echo   BUILD_DIR          Path to the compiled output directory
echo   BUILD_ARTIFACT     Path to the compiled output file (.out)
echo   TOOLBOX_PATH       Path to the SimpleLink WiFi Toolbox installation directory
echo.
exit /b 0

:main
REM Get input parameters
set "SDK_DIR=%~1"
set "SYSCONFIG_ARTIFACT=%~2"
set "BUILD_DIR=%~3"
set "BUILD_ARTIFACT=%~4"
set "TOOLBOX_DIR=%~5"

REM Check if parameters are provided
if "%SDK_DIR%"=="" (
    echo ERROR: SDK path not provided.
    echo For help, use: %0 --help
    exit /b 1
)

if "%SYSCONFIG_ARTIFACT%"=="" (
    echo ERROR: SysConfig artifacts path not provided.
    echo For help, use: %0 --help
    exit /b 1
)

if "%BUILD_DIR%"=="" (
    echo ERROR: Build path not provided.
    echo For help, use: %0 --help
    exit /b 1
)

if "%BUILD_ARTIFACT%"=="" (
    echo ERROR: Build artifact not provided.
    echo For help, use: %0 --help
    exit /b 1
)

if "%TOOLBOX_DIR%"=="" (
    echo ERROR: SimpleLink WiFi Toolbox path not provided.
    echo For help, use: %0 --help
    exit /b 1
)

REM Create artifacts directory
set "toolbox_artifacts_dir=%BUILD_DIR%\toolbox"
if exist "%toolbox_artifacts_dir%" (
    rmdir /S /Q "%toolbox_artifacts_dir%"
)
mkdir "%toolbox_artifacts_dir%"

REM Set common paths
set "private_key=%TOOLBOX_DIR%\programmer\keys\rootCA_privKey.pem"
set "public_key=%TOOLBOX_DIR%\programmer\keys\rootCA_pubKey.pem"

set "fuses_programming_instructions_cc35xxe_path=%TOOLBOX_DIR%\programmer\activation_and_initial_programming\jsons\ti_debug\fuse_prog_inst_param.CC35XXE.json"
set "fuses_programming_instructions_cc35xx_path=%TOOLBOX_DIR%\programmer\activation_and_initial_programming\jsons\ti_debug\fuse_prog_inst_param.CC35XX.json"

if exist "!fuses_programming_instructions_cc35xxe_path!" (
    set fuses_programming_instructions=!fuses_programming_instructions_cc35xxe_path!
        if exist "!fuses_programming_instructions_cc35xx_path!" (
        echo WARNING: Found both CC35XXE and CC35XX fuses. Using CC35XXE fuses: !fuses_programming_instructions!
    )  
) else if exist "!fuses_programming_instructions_cc35xx_path!" (
    set fuses_programming_instructions=!fuses_programming_instructions_cc35xx_path!
) else (
    echo ERROR: No fuse programming instruction found at any of these locations:
    echo   - !fuses_programming_instructions_cc35xx_path!
    echo   - !fuses_programming_instructions_cc35xxe_path!
    echo Please ensure at least one of these files exists.
    exit /b 1
)

REM Build and sign programming instructions image
echo Building and signing programming instructions image ...
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build programming_image --flash_memory_config "%SYSCONFIG_ARTIFACT%\external_memory_configurator.json" --fuses_programming_instructions "%fuses_programming_instructions%" --dir_out_path "%toolbox_artifacts_dir%"
if errorlevel 1 (
    echo ERROR: Building programming instructions image failed.
    exit /b %ERRORLEVEL%
)
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder sign programming_image --unsign_image "%toolbox_artifacts_dir%\programming_instructions_image.unsign.bin" --private_key "%private_key%" --public_key "%public_key%" --dir_out_path "%toolbox_artifacts_dir%"
if errorlevel 1 (
    echo ERROR: Signing programming instructions image failed.
    exit /b %ERRORLEVEL%
)
REM Build and sign programming action request
echo Building and signing programming action request ...
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build action_request --type programming --params_json "%SYSCONFIG_ARTIFACT%\action_params.json" --dir_out_path "%toolbox_artifacts_dir%" --flat_json
if errorlevel 1 (
    echo ERROR: Building programming action request failed.
    exit /b %ERRORLEVEL%
)
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder sign action_request --unsign_request "%toolbox_artifacts_dir%\programming_action_request.unsign.bin" --private_key "%private_key%" --public_key "%public_key%" --dir_out_path "%toolbox_artifacts_dir%"
if errorlevel 1 (
    echo ERROR: Signing programming action request failed.
    exit /b %ERRORLEVEL%
)
REM Build and sign debug action request
echo Building and signing debug action request ...
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build action_request --type debug --params_json "%SYSCONFIG_ARTIFACT%\action_params.json" --dir_out_path "%toolbox_artifacts_dir%"
if errorlevel 1 (
    echo ERROR: Building debug action request failed.
    exit /b %ERRORLEVEL%
)
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder sign action_request --unsign_request "%toolbox_artifacts_dir%\debug_action_request.unsign.bin" --private_key "%private_key%" --public_key "%public_key%" --dir_out_path "%toolbox_artifacts_dir%"
if errorlevel 1 (
    echo ERROR: Signing debug action request failed.
    exit /b %ERRORLEVEL%
)
set "key_value=programming_instructions=%toolbox_artifacts_dir%\programming_instructions_image.sign.bin actions_req_paths.programming=%toolbox_artifacts_dir%\programming_action_request.sign.bin actions_req_paths.debug=%toolbox_artifacts_dir%\debug_action_request.sign.bin"

:: Extract from action_params whether to build images or not
for /f "usebackq tokens=1,2 delims==" %%A in ("%toolbox_artifacts_dir%\action_params_flat.txt") do (
set "%%A=%%B"
)

:: Extract images versions
for /f "usebackq tokens=1,2 delims==" %%A in ("%SYSCONFIG_ARTIFACT%\versions.txt") do (
set "%%A=%%B"
)

REM Build conf bin file 
if exist "%SDK_DIR%\tools\cc35xx_conf" (
    echo cc35xx_conf directory exists, building conf bin ...
    set "CONF_DIR=%SDK_DIR%\tools\cc35xx_conf"
    set DEVICE_FAMILY=CC35X1E
) else (
    echo cc35xx_conf directory does not exist. Creating bin from default configuration ...
    if exist "%TOOLBOX_DIR%\ini-composer\cc35x1e_conf_default" (
        set "CONF_DIR=%TOOLBOX_DIR%\ini-composer\cc35x1e_conf_default"
        set DEVICE_FAMILY=CC35X1E
    ) else (
        set "CONF_DIR=%TOOLBOX_DIR%\ini-composer\cc35x1_conf_default"
        set DEVICE_FAMILY=CC35X1
    )
)
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" ini-composer generate bin_from_files --device_family %DEVICE_FAMILY% --dict "%CONF_DIR%\dictionary_cc35xx.txt" --ini "%BUILD_DIR%\syscfg\cc35xx-conf.ini" --default_conf "%CONF_DIR%\default_cc35xx.conf" --header "%CONF_DIR%\conf_cc35xx.h" --output "%toolbox_artifacts_dir%\cc35xx-conf.bin"
if errorlevel 1 (
    echo ERROR: Generation bin file from INI Composer failed.
    exit /b %ERRORLEVEL%
)

REM Build vendor image if needed
if "%primary_vendor_image%"=="true" (
    echo Building and signing primary vendor image ...
    call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build vendor_image  --vendor_out_file "%BUILD_ARTIFACT%" --dir_out_path "%toolbox_artifacts_dir%" --version "%primary_vendor_image_version%" --output_file_name "primary_vendor_image.bin"
    if errorlevel 1 (
        echo ERROR: Building primary vendor image failed.
        exit /b %ERRORLEVEL%
    )
    call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder sign vendor_image --unsign_image "%toolbox_artifacts_dir%\primary_vendor_image.unsign.bin" --private_key "%private_key%" --public_key "%public_key%"
    if errorlevel 1 (
        echo ERROR: Signing primary vendor image failed.
        exit /b %ERRORLEVEL%
    )
    set "key_value=%key_value% primary_vendor_image="%toolbox_artifacts_dir%\primary_vendor_image.sign.bin""
)

if "%secondary_vendor_image%"=="true" (
    echo Building and signing secondary vendor image ...
    call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build vendor_image --vendor_out_file "%BUILD_ARTIFACT%" --dir_out_path "%toolbox_artifacts_dir%" --version "%secondary_vendor_image_version%" --output_file_name "secondary_vendor_image.bin"
    if errorlevel 1 (
        echo ERROR: Building secondary vendor image failed.
        exit /b %ERRORLEVEL%
    )
    call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder sign vendor_image --unsign_image "%toolbox_artifacts_dir%\secondary_vendor_image.unsign.bin" --private_key "%private_key%" --public_key "%public_key%"
    if errorlevel 1 (
        echo ERROR: Signing secondary vendor image failed.
        exit /b %ERRORLEVEL%
    )
    set "key_value=%key_value% secondary_vendor_image="%toolbox_artifacts_dir%\secondary_vendor_image.sign.bin""
)

REM Build boot sector image if needed
if "%boot_sector%"=="true" (
    echo Building boot sector image ...
    call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build boot_sector_image --programming_instruction_image "%toolbox_artifacts_dir%\programming_instructions_image.sign.bin" --dir_out_path "%toolbox_artifacts_dir%"
    if errorlevel 1 (
        echo ERROR: Building boot sector image failed.
        exit /b %ERRORLEVEL%
    )
    set "key_value=!key_value! boot_sector=%toolbox_artifacts_dir%\boot_sector_image.bin"
)

REM Build primary TBL image if needed
if "%primary_tbl%"=="true" (
    echo Building Primary TBL image ...
   
    REM Find tbl container path
    set "sdk_tbl_container_path=%SDK_DIR%\tools\TI_Containers\ti_bootloader_primary.sign.bin"
    set "toolbox_tbl_cc35xx_path=%TOOLBOX_DIR%\programmer\tbl\ti_bootloader.CC35XX.sign.bin"
    set "toolbox_tbl_cc35xxe_path=%TOOLBOX_DIR%\programmer\tbl\ti_bootloader.CC35XXE.sign.bin"
    
    if exist "!sdk_tbl_container_path!" (
        set tbl_container_path=!sdk_tbl_container_path!
    ) else if exist "!toolbox_tbl_cc35xxe_path!" (
        set tbl_container_path=!toolbox_tbl_cc35xxe_path!
         if exist "!toolbox_tbl_cc35xx_path!" (
            echo WARNING: Found both CC35XXE and CC35XX TBL containers. Using CC35XXE TBL container from toolbox: !tbl_container_path!
        )  
    ) else if exist "!toolbox_tbl_cc35xx_path!" (
        set tbl_container_path=!toolbox_tbl_cc35xx_path!

    ) else (
        echo ERROR: No TBL container found at any of these locations:
        echo   - !sdk_tbl_container_path!
        echo   - !toolbox_tbl_cc35xx_path!
        echo   - !toolbox_tbl_cc35xxe_path!
        echo Please ensure at least one of these files exists.
        exit /b 1
    )
        
    call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build tbl_image --ti_sign_container "!tbl_container_path!" --dir_out_path "%toolbox_artifacts_dir%" --output_file_name "primary_tbl_image.bin"
    if errorlevel 1 (
        echo ERROR: Building primary tbl image failed.
        exit /b %ERRORLEVEL%
    )
    set "key_value=!key_value! primary_tbl=%toolbox_artifacts_dir%\primary_tbl_image.bin"
)

REM Build secondary TBL image if needed
if "%secondary_tbl%"=="true" (
    echo Building Secondary TBL image ...
   
    REM Find tbl container path
    set "sdk_tbl_container_path=%SDK_DIR%\tools\TI_Containers\ti_bootloader_secondary.sign.bin"
    set "toolbox_tbl_cc35xx_path=%TOOLBOX_DIR%\programmer\tbl\ti_bootloader.CC35XX.sign.bin"
    set "toolbox_tbl_cc35xxe_path=%TOOLBOX_DIR%\programmer\tbl\ti_bootloader.CC35XXE.sign.bin"
    
    if exist "!sdk_tbl_container_path!" (
        set tbl_container_path=!sdk_tbl_container_path!
    ) else if exist "!toolbox_tbl_cc35xxe_path!" (
        set tbl_container_path=!toolbox_tbl_cc35xxe_path!
         if exist "!toolbox_tbl_cc35xx_path!" (
            echo WARNING: Found both CC35XXE and CC35XX TBL containers. Using CC35XXE TBL container from toolbox: !tbl_container_path!
        )  
    ) else if exist "!toolbox_tbl_cc35xx_path!" (
        set tbl_container_path=!toolbox_tbl_cc35xx_path!

    ) else (
        echo ERROR: No TBL container found at any of these locations:
        echo   - !sdk_tbl_container_path!
        echo   - !toolbox_tbl_cc35xx_path!
        echo   - !toolbox_tbl_cc35xxe_path!
        echo Please ensure at least one of these files exists.
        exit /b 1
    )
        
    call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build tbl_image --ti_sign_container "!tbl_container_path!" --dir_out_path "%toolbox_artifacts_dir%" --output_file_name "secondary_tbl_image.bin"
    if errorlevel 1 (
        echo ERROR: Building secondary tbl image failed.
        exit /b %ERRORLEVEL%
    )
    set "key_value=!key_value! secondary_tbl=%toolbox_artifacts_dir%\secondary_tbl_image.bin"
)


REM Build primary WSOC image if needed
if "%primary_ti_wsoc%"=="true" (
    echo Building Primary WSoC image ...
    
    REM Find wsoc container path
    set "sdk_wsoc_container_path=%SDK_DIR%\tools\TI_Containers\ti_wireless_firmware_primary.bin"
    set "toolbox_wsoc_cc35xx_path=%TOOLBOX_DIR%\programmer\ti_wireless_firmware\ti_wireless_firmware.CC35XX.bin"
    set "toolbox_wsoc_cc35xxe_path=%TOOLBOX_DIR%\programmer\ti_wireless_firmware\ti_wireless_firmware.CC35XXE.bin"
          
    if exist "!sdk_wsoc_container_path!" (
        set wsoc_container_path=!sdk_wsoc_container_path!
    ) else if exist "!toolbox_wsoc_cc35xxe_path!" (
        set wsoc_container_path=!toolbox_wsoc_cc35xxe_path!
         if exist "!toolbox_wsoc_cc35xx_path!" (
            echo WARNING: Found both CC35XXE and CC35XX WSOC containers. Using CC35XXE WSOC container from toolbox: !wsoc_container_path!
        )  
    ) else if exist "!toolbox_wsoc_cc35xx_path!" (
        set wsoc_container_path=!toolbox_wsoc_cc35xx_path!

    ) else (
        echo ERROR: No WSOC container found at any of these locations:
        echo   - !sdk_tbl_container_path!
        echo   - !toolbox_wsoc_cc35xx_path!
        echo   - !toolbox_wsoc_cc35xxe_path!
        echo Please ensure at least one of these files exists.
        exit /b 1
    )

    REM Check if version provided
    if %primary_wsoc_image_version% == "" (
        call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build ti_wireless_fw_image --ti_wireless_fw_sign_container "!wsoc_container_path!" --dir_out_path "%toolbox_artifacts_dir%" --output_file_name "primary_ti_wireless_fw_image.bin"
    ) else (
        call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build ti_wireless_fw_image --ti_wireless_fw_sign_container "!wsoc_container_path!" --dir_out_path "%toolbox_artifacts_dir%" --output_file_name "primary_ti_wireless_fw_image.bin" --version !primary_wsoc_image_version!
    )
    if errorlevel 1 (
        echo ERROR: Building Primary WSoC image failed.
        exit /b %ERRORLEVEL%
    )
    set "key_value=!key_value! primary_ti_wsoc=%toolbox_artifacts_dir%\primary_ti_wireless_fw_image.bin"
)

REM Build secondary WSOC image if needed
if "%secondary_ti_wsoc%"=="true" (
    echo Building Secondary WSoc image ...

    REM Find wsoc container path
    set "sdk_wsoc_container_path=%SDK_DIR%\tools\TI_Containers\ti_wireless_firmware_secondary.bin"
    set "toolbox_wsoc_cc35xx_path=%TOOLBOX_DIR%\programmer\ti_wireless_firmware\ti_wireless_firmware.CC35XX.bin"
    set "toolbox_wsoc_cc35xxe_path=%TOOLBOX_DIR%\programmer\ti_wireless_firmware\ti_wireless_firmware.CC35XXE.bin"
          
    if exist "!sdk_wsoc_container_path!" (
        set wsoc_container_path=!sdk_wsoc_container_path!
    ) else if exist "!toolbox_wsoc_cc35xxe_path!" (
        set wsoc_container_path=!toolbox_wsoc_cc35xxe_path!
         if exist "!toolbox_wsoc_cc35xx_path!" (
            echo WARNING: Found both CC35XXE and CC35XX WSOC containers. Using CC35XXE WSOC container from toolbox: !wsoc_container_path!
        )  
    ) else if exist "!toolbox_wsoc_cc35xx_path!" (
        set wsoc_container_path=!toolbox_wsoc_cc35xx_path!

    ) else (
        echo ERROR: No WSOC container found at any of these locations:
        echo   - !sdk_tbl_container_path!
        echo   - !toolbox_wsoc_cc35xx_path!
        echo   - !toolbox_wsoc_cc35xxe_path!
        echo Please ensure at least one of these files exists.
        exit /b 1
    )

    REM Check if version provided
    if %secondary_wsoc_image_version% == "" (
        call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build ti_wireless_fw_image --ti_wireless_fw_sign_container "!wsoc_container_path!" --dir_out_path "%toolbox_artifacts_dir%" --output_file_name "secondary_ti_wireless_fw_image.bin"
    ) else (
        call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build ti_wireless_fw_image --ti_wireless_fw_sign_container "!wsoc_container_path!" --dir_out_path "%toolbox_artifacts_dir%" --output_file_name "secondary_ti_wireless_fw_image.bin" --version !secondary_wsoc_image_version!
    )
    if errorlevel 1 (
        echo ERROR: Building Secondary WSoC image failed.
        exit /b %ERRORLEVEL%
    )
    set "key_value=!key_value! secondary_ti_wsoc=%toolbox_artifacts_dir%\secondary_ti_wireless_fw_image.bin"
)

REM Update tools_settings
echo Updating tools_setting.json ....
call "%TOOLBOX_DIR%\simplelink-wifi-toolbox" flash-images-builder build tool_settings --key_value %key_value% --output_path "%toolbox_artifacts_dir%\tool_settings.json"
if errorlevel 1 (
        echo ERROR: Updating tool_settings.json failed.
        exit /b %ERRORLEVEL%
    )
echo Process completed successfully.
exit /b 0