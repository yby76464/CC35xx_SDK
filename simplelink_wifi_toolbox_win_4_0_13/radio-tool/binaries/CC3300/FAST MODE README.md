# FAST MODE README
This README descirbes how to use the alternate "Fast Mode" RAM bootloader for the CC33xx devices. The purpose of "Fast Mode" is to speed up the device initialization when using Radio Tool for production line testing. This is an experimental feature and may behave slightly differently across CC33XX based designs. 

## Files in Folder
* cc33xx_2nd_loader.bin [70 KBytes] - Default TI Bootloader
* cc33xx_2nd_loader.bin.fast_mode [33 KBytes] - Fast Mode enabled TI Bootloader 
* cc33xx_fw.bin [525 KBytes] - TI Firmware
* cc33xx-conf.bin [1 KBytes] - TI Firmware Configuration 
* logger.bin [575 KBytes] - TI Firmware Logger Parser


## How to start Radio Tool in Fast Mode 
Starting Radio Tool with fast mode can only be done via the command line interface (CLI). In order to work with the CLI, you should first identify and record the serial number of the XDS110 that is used to connect to the device.

NOTE: 
Some of the parameters in the commands below must be updated before running them. Those parameters are:
* <x_x_x> - Toolbox version .
* <XDS110_SN> - Serial number of connected XDS110, in case only one device connect to PC this can be replace with 'auto'.
* <CC33XX> - Replace with part number of connect CC33XX booster pack, for example CC3351. 

Steps:
1. Start CMD in windows or Terminal in Linux 
2. Navigate into the Toolbox directory
```batch 
Windows:

cd c:\ti\simplelink_wifi_toolbox_win_<x_x_x> 
```
```sh
Linux / macOS:

cd /home/${USER}/simplelink_wifi_toolbox_lin_<x_x_x> 
```
3. Start Radio Tool
```batch 
Windows:

simplelink-wifi-toolbox.exe radio-tool -i XDS110 -param1 <XDS110_SN> common load_radio_tool --tbl radio-tool\binaries\<CC33XX>\cc33xx_2nd_loader.bin.fast_mode --firmware radio-tool\binaries\<CC33XX>\cc33xx_fw.bin --conf_bin radio-tool\binaries\<CC33XX>\cc33xx-conf.bin --device_family CC33XX --tbl_dl_index 23 --firmware_dl_index 1 --conf_bin_dl_index 1 --sleep_tbl_fw 0 --sleep_fw_confbin 0
```
```sh
Linux / macOS:

./simplelink-wifi-toolbox radio-tool -i XDS110 -param1 <XDS110_SN> common load_radio_tool --tbl radio-tool\binaries\<CC33XX>\cc33xx_2nd_loader.bin.fast_mode --firmware radio-tool\binaries\<CC33XX>\cc33xx_fw.bin --conf_bin radio-tool\binaries\<CC33XX>\cc33xx-conf.bin --device_family CC33XX --tbl_dl_index 23 --firmware_dl_index 1 --conf_bin_dl_index 1 --sleep_tbl_fw 0 --sleep_fw_confbin 0
```
* Expected output 
```
2025-07-04 10:06:45,779: Loading TBL ...
2025-07-04 10:06:48,677: Loading Firmware ...
2025-07-04 10:06:55,096: Loading Configuration ...
2025-07-04 10:06:55,650: Summary
+--------------------------------+-----------------+------------+
| Step                           | File Size [kB]  | Time [Sec] |
+--------------------------------+-----------------+------------+
| Loading TBL                    | 33.636          | 2.896      |
| Wait for TBL to load           | 0               | 0.000      |
| Loading Firmware               | 538.904         | 6.419      |
| Wait for Firmware to load      | 0               | 0.000      |
| Loading Configuration          | 1.280           | 0.552      |
| ------------------------------ | --------------- | ---------- |
| Total Time                     | 573.820         | 9.867      |
+--------------------------------+-----------------+------------+
```

** For information about command type
```batch
Windows:

simplelink-wifi-toolbox.exe radio-tool -i XDS110 -param1 <XDS110_SN> common load_radio_tool -h
```
```sh
Linux / macOS:

./simplelink-wifi-toolbox radio-tool -i XDS110 -param1 <XDS110_SN> common load_radio_tool -h
```

## How to use Radio Tool GUI after loading in Fast Mode
If you want to work with the Radio Tool GUI after starting the device with "Fast Mode", in the Radio Tool intro view for "Containers Load" select "Use Pre-Loaded Containers" from the drop-down list.