@echo off

setlocal enableextensions enabledelayedexpansion

@echo Executing:  %~fn0

set ROOT_FOLDER=%~dp0..\..

set LOGS_FOLDER=%ROOT_FOLDER%\logs
set CB_FOLDER=%ROOT_FOLDER%\container-builder
set IC_FOLDER=%ROOT_FOLDER%\ini-composer
set RT_FOLDER=%ROOT_FOLDER%\radio-tool
set WL_FOLDER=%ROOT_FOLDER%\wlogger

if exist %LOGS_FOLDER% rd /s /q %LOGS_FOLDER%
if exist %CB_FOLDER%\containers rd /s /q %CB_FOLDER%\containers
if exist %IC_FOLDER%\configuration rd /s /q %IC_FOLDER%\configuration
if exist %RT_FOLDER%\configuration rd /s /q %RT_FOLDER%\configuration
if exist %WL_FOLDER%\logs rd /s /q %WL_FOLDER%\logs
if exist %WL_FOLDER%\tmp rd /s /q %WL_FOLDER%\tmp
if exist %WL_FOLDER%\web\temporary_files rd /s /q %WL_FOLDER%\web\temporary_files



