
VERSION := 0.0.2

SDK_DIR ?= 
SYSCONFIG_ARTIFACT ?= 
BUILD_DIR ?= 
BUILD_ARTIFACT ?= 
TOOLBOX_DIR ?= 

ifneq ($(SYSCONFIG_ARTIFACT),)
include $(SYSCONFIG_ARTIFACT)/action_request_extra.txt
endif


# Toolbox 
TOOLBOX_CMD := $(TOOLBOX_DIR)/simplelink-wifi-toolbox
SIGNING_MODULE = $(TOOLBOX_DIR)/flash-images-builder/signing_module/sign.py
FUSES_PROGRAMMING_INSTRUCTIONS := $(TOOLBOX_DIR)/programmer/activation_and_initial_programming/jsons/authentication_bypass/fuse_prog_inst_param.CC35XXE.json
TB_CONF_BIN_DIR = $(TOOLBOX_DIR)/ini-composer/cc35x1e_conf_default/
TB_PRIMARY_TI_BOOTLOADER = $(TOOLBOX_DIR)/programmer/tbl/ti_bootloader.CC35XXE.sign.bin
TB_SECONDARY_TI_BOOTLOADER = $(TOOLBOX_DIR)/programmer/tbl/ti_bootloader.CC35XXE.sign.bin
TB_PRIMARY_WSOC = $(TOOLBOX_DIR)/programmer/ti_wireless_firmware/ti_wireless_firmware.CC35XXE.bin
TB_SECONDARY_WSOC = $(TOOLBOX_DIR)/programmer/ti_wireless_firmware/ti_wireless_firmware.CC35XXE.bin

# SDK files
SDK_CONF_BIN_DIR = $(SDK_DIR)/tools/cc35xx_conf/
SDK_PRIMARY_TI_BOOTLOADER = $(SDK_DIR)/tools/tbl/TI_Containers/ti_bootloader_primary.sign.bin
SDK_SECONDARY_TI_BOOTLOADER = $(SDK_DIR)/tools/tbl/TI_Containers/ti_bootloader_secondary.sign.bin
SDK_PRIMARY_WSOC = $(SDK_DIR)/tools/tbl/TI_Containers/ti_wireless_firmware_primary.bin
SDK_SECONDARY_WSOC = $(SDK_DIR)/tools/tbl/TI_Containers/ti_wireless_firmware_secondary.bin

# SysConfig generated artifacts
EXTERNAL_MEMORY_CONFIGURATOR := $(SYSCONFIG_ARTIFACT)/external_memory_configurator.json
ACTIONS_PARAMS := $(SYSCONFIG_ARTIFACT)/action_params.json
CONF_INI := $(SYSCONFIG_ARTIFACT)/cc35xx-conf.ini

# Toolbox generated artifacts
TOOLBOX_ARTIFACTS_DIR := $(BUILD_DIR)/toolbox
CONF_BIN := $(TOOLBOX_ARTIFACTS_DIR)/cc35xx-conf.bin
PROGRAMMING_INST_UNSIGN := $(TOOLBOX_ARTIFACTS_DIR)/programming_instructions_image.unsign.bin
PROGRAMMING_INST_SIGN := $(TOOLBOX_ARTIFACTS_DIR)/programming_instructions_image.sign.bin
PROGRAMMING_ACTION_UNSIGN := $(TOOLBOX_ARTIFACTS_DIR)/programming_action_request.unsign.bin
PROGRAMMING_ACTION_SIGN := $(TOOLBOX_ARTIFACTS_DIR)/programming_action_request.sign.bin
DEBUG_ACTION_UNSIGN := $(TOOLBOX_ARTIFACTS_DIR)/debug_action_request.unsign.bin
DEBUG_ACTION_SIGN := $(TOOLBOX_ARTIFACTS_DIR)/debug_action_request.sign.bin
PRIMARY_VENDOR_IMAGE_UNSIGN := $(TOOLBOX_ARTIFACTS_DIR)/primary_vendor_image.unsign.bin
PRIMARY_VENDOR_IMAGE_SIGN := $(TOOLBOX_ARTIFACTS_DIR)/primary_vendor_image.sign.bin
SECONDARY_VENDOR_IMAGE_UNSIGN := $(TOOLBOX_ARTIFACTS_DIR)/secondary_vendor_image.unsign.bin
SECONDARY_VENDOR_IMAGE_SIGN := $(TOOLBOX_ARTIFACTS_DIR)/secondary_vendor_image.sign.bin
BOOT_SECTOR_IMAGE := $(TOOLBOX_ARTIFACTS_DIR)/boot_sector_image.bin
PRIMARY_TI_BOOTLOADER_IMAGE := $(TOOLBOX_ARTIFACTS_DIR)/primary_tbl_image.bin
SECONDARY_TI_BOOTLOADER_IMAGE := $(TOOLBOX_ARTIFACTS_DIR)/secondary_tbl_image.bin
PRIMARY_WSOC_IMAGE := $(TOOLBOX_ARTIFACTS_DIR)/primary_ti_wireless_fw_image.bin
SECONDARY_WSOC_IMAGE := $(TOOLBOX_ARTIFACTS_DIR)/secondary_ti_wireless_fw_image.bin
TOOL_SETTINGS := $(TOOLBOX_ARTIFACTS_DIR)/tool_settings.json


CONF_BIN_DIR ?= ""
ifneq ($(wildcard $(SDK_CONF_BIN_DIR)),)
	CONF_BIN_DIR = $(SDK_CONF_BIN_DIR)
else
	CONF_BIN_DIR = $(TB_CONF_BIN_DIR)
endif

PRIMARY_TI_BOOTLOADER ?= ""
ifneq ($(wildcard $(SDK_PRIMARY_TI_BOOTLOADER)),)
	PRIMARY_TI_BOOTLOADER = $(SDK_PRIMARY_TI_BOOTLOADER)
else
	PRIMARY_TI_BOOTLOADER = $(TB_PRIMARY_TI_BOOTLOADER)
endif
SECONDARY_TI_BOOTLOADER ?= ""
ifneq ($(wildcard $(SDK_SECONDARY_TI_BOOTLOADER)),)
	SECONDARY_TI_BOOTLOADER = $(SDK_SECONDARY_TI_BOOTLOADER)
else
	SECONDARY_TI_BOOTLOADER = $(TB_SECONDARY_TI_BOOTLOADER)
endif

PRIMARY_WSOC ?= ""
ifneq ($(wildcard $(SDK_PRIMARY_WSOC)),)
	PRIMARY_WSOC = $(SDK_PRIMARY_WSOC)
else
	PRIMARY_WSOC = $(TB_PRIMARY_WSOC)
endif
SECONDARY_WSOC ?= ""
ifneq ($(wildcard $(SDK_SECONDARY_WSOC)),)
	SECONDARY_WSOC = $(SDK_SECONDARY_WSOC)
else
	SECONDARY_WSOC = $(TB_SECONDARY_WSOC)
endif

DEPS = $(PROGRAMMING_INST_SIGN) $(PROGRAMMING_ACTION_SIGN) $(DEBUG_ACTION_SIGN)
ifeq ("$(primary_vendor_image)", "true")
	DEPS += $(PRIMARY_VENDOR_IMAGE_SIGN)
endif
ifeq ("$(secondary_vendor_image)", "true")
	DEPS += $(SECONDARY_VENDOR_IMAGE_SIGN)
endif
ifeq ("$(boot_sector)", "true")
	DEPS += $(BOOT_SECTOR_IMAGE)
endif
ifeq ("$(primary_tbl)", "true")
	DEPS += $(PRIMARY_TI_BOOTLOADER_IMAGE)
endif
ifeq ("$(secondary_tbl)", "true")
	DEPS += $(SECONDARY_TI_BOOTLOADER_IMAGE)
endif
ifeq ("$(primary_ti_wsoc)", "true")
	DEPS += $(PRIMARY_WSOC_IMAGE)
endif
ifeq ("$(secondary_ti_wsoc)", "true")
	DEPS += $(SECONDARY_WSOC_IMAGE)
endif

$(PROGRAMMING_INST_SIGN): $(EXTERNAL_MEMORY_CONFIGURATOR)
	@echo "Building programming instructions image..."
	$(TOOLBOX_CMD) flash-images-builder build programming_image --flash_memory_config "$(EXTERNAL_MEMORY_CONFIGURATOR)" --fuses_programming_instructions "$(FUSES_PROGRAMMING_INSTRUCTIONS)" --activation_type ${activation_type} --signing_module $(SIGNING_MODULE) --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

	@echo "Signing programming instructions image..."
	$(TOOLBOX_CMD) flash-images-builder sign programming_image --unsign_image $(PROGRAMMING_INST_UNSIGN) --activation_type ${activation_type} --signing_module $(SIGNING_MODULE) --dir_out_path $(TOOLBOX_ARTIFACTS_DIR)

$(PROGRAMMING_ACTION_SIGN): $(ACTIONS_PARAMS)
	@echo "Building programming action request..."
	$(TOOLBOX_CMD) flash-images-builder build action_request --type programming --params_json "$(ACTIONS_PARAMS)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

	@echo "Signing programming action request..."
	$(TOOLBOX_CMD) flash-images-builder sign action_request --unsign_request "$(PROGRAMMING_ACTION_UNSIGN)" --activation_type ${activation_type} --signing_module "$(SIGNING_MODULE)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

$(DEBUG_ACTION_SIGN): $(ACTIONS_PARAMS)
	@echo "Building debug action request..."
	$(TOOLBOX_CMD) flash-images-builder build action_request --type debug --params_json "$(ACTIONS_PARAMS)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

	@echo "Signing debug action request..."
	$(TOOLBOX_CMD) flash-images-builder sign action_request --unsign_request "$(DEBUG_ACTION_UNSIGN)" --activation_type ${activation_type} --signing_module "$(SIGNING_MODULE)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

$(CONF_BIN): $(CONF_INI)
	@echo "Building conf.bin from : $(CONF_BIN_DIR)"
	$(TOOLBOX_CMD) ini-composer generate bin_from_files --device_family CC35X1E --dict "$(CONF_BIN_DIR)dictionary_cc35xx.txt" --default_conf "$(CONF_BIN_DIR)default_cc35xx.conf" --header "$(CONF_BIN_DIR)conf_cc35xx.h" --ini "$(CONF_INI)" --output "$(CONF_BIN)"

$(PRIMARY_VENDOR_IMAGE_SIGN): $(CONF_BIN) $(BUILD_ARTIFACT)
	@echo "Building primary vendor image..."
	$(TOOLBOX_CMD) flash-images-builder build vendor_image --vendor_out_file "$(BUILD_ARTIFACT)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)" --version "$(primary_vendor_image_version)" --output_file_name "primary_vendor_image.bin"

	@echo "Signing primary vendor image..."
	$(TOOLBOX_CMD) flash-images-builder sign vendor_image --unsign_image "$(PRIMARY_VENDOR_IMAGE_UNSIGN)" --activation_type ${activation_type} --signing_module "$(SIGNING_MODULE)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

$(SECONDARY_VENDOR_IMAGE_SIGN): $(CONF_BIN) $(BUILD_ARTIFACT)
	@echo "Building secondary vendor image..."
	$(TOOLBOX_CMD) flash-images-builder build vendor_image --vendor_out_file "$(BUILD_ARTIFACT)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)" --version $(secondary_vendor_image_version) --output_file_name "secondary_vendor_image.bin"

	@echo "Signing secondary vendor image..."
	$(TOOLBOX_CMD) flash-images-builder sign vendor_image --unsign_image "$(SECONDARY_VENDOR_IMAGE_UNSIGN)" --activation_type ${activation_type} --signing_module "$(SIGNING_MODULE)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

$(BOOT_SECTOR_IMAGE): $(PROGRAMMING_INST_SIGN)
	@echo "Building boot sector image..."
	$(TOOLBOX_CMD) flash-images-builder build boot_sector_image --programming_instruction_image "$(PROGRAMMING_INST_SIGN)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)"

$(PRIMARY_TI_BOOTLOADER_IMAGE): $(ACTIONS_PARAMS)
	@echo "Building primary TBL image..."
	$(TOOLBOX_CMD) flash-images-builder build tbl_image --ti_sign_container "$(PRIMARY_TI_BOOTLOADER)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)" --output_file_name "primary_tbl_image.bin"

$(SECONDARY_TI_BOOTLOADER_IMAGE): $(ACTIONS_PARAMS)
	@echo "Building secondary TBL image..."
	$(TOOLBOX_CMD) flash-images-builder build tbl_image --ti_sign_container "$(SECONDARY_TI_BOOTLOADER)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)" --output_file_name "secondary_tbl_image.bin"

$(PRIMARY_WSOC_IMAGE): $(ACTIONS_PARAMS)
	@echo "Building primary WSOC image..."
	$(TOOLBOX_CMD) flash-images-builder build ti_wireless_fw_image --ti_wireless_fw_sign_container "$(PRIMARY_WSOC)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)" --output_file_name "primary_ti_wireless_fw_image.bin" $(if $(strip $(primary_wsoc_image_version)),--version "$(primary_wsoc_image_version)")

$(SECONDARY_WSOC_IMAGE): $(ACTIONS_PARAMS)
	@echo "Building secondary WSOC image..."
	$(TOOLBOX_CMD) flash-images-builder build ti_wireless_fw_image --ti_wireless_fw_sign_container "$(SECONDARY_WSOC)" --dir_out_path "$(TOOLBOX_ARTIFACTS_DIR)" --output_file_name "secondary_ti_wireless_fw_image.bin" $(if $(strip $(secondary_wsoc_image_version)),--version "$(secondary_wsoc_image_version)")

$(TOOL_SETTINGS): $(DEPS)
	@echo "Building tool_settings.json"
	$(TOOLBOX_CMD) flash-images-builder build tool_settings \
	--output_path "$(TOOL_SETTINGS)" \
	--key_value \
	programming_instructions=$(PROGRAMMING_INST_SIGN) \
	actions_req_paths.programming=$(PROGRAMMING_ACTION_SIGN) \
	actions_req_paths.debug=$(DEBUG_ACTION_SIGN) \
    primary_vendor_image=$(if $(filter true,$(primary_vendor_image)),$(PRIMARY_VENDOR_IMAGE_SIGN),) \
    secondary_vendor_image=$(if $(filter true,$(secondary_vendor_image)),$(SECONDARY_VENDOR_IMAGE_SIGN),) \
    boot_sector=$(if $(filter true,$(boot_sector)),$(BOOT_SECTOR_IMAGE),) \
    primary_tbl=$(if $(filter true,$(primary_tbl)),$(PRIMARY_TI_BOOTLOADER_IMAGE),) \
    secondary_tbl=$(if $(filter true,$(secondary_tbl)),$(SECONDARY_TI_BOOTLOADER_IMAGE),) \
    primary_ti_wsoc=$(if $(filter true,$(primary_ti_wsoc)),$(PRIMARY_WSOC_IMAGE),) \
    secondary_ti_wsoc=$(if $(filter true,$(secondary_ti_wsoc)),$(SECONDARY_WSOC_IMAGE),)

all: $(TOOL_SETTINGS)
	@echo "Process completed successfully"

# Help message
help:
	@echo ""
	@echo "$(COLOR_BLUE)TI SimpleLink WiFi Toolbox Image Builder Makefile$(COLOR_RESET)"
	@echo "=================================================="
	@echo ""
	@echo "This Makefile automates the process of building and signing images for TI SimpleLink devices."
	@echo ""
	@echo "$(COLOR_GREEN)Usage:$(COLOR_RESET)"
	@echo "  make all SDK_DIR=<path> SYSCONFIG_ARTIFACT=<path> BUILD_DIR=<path> BUILD_ARTIFACT=<path> TOOLBOX_DIR=<path>"
	@echo ""
	@echo "$(COLOR_GREEN)Required Parameters:$(COLOR_RESET)"
	@echo "  SDK_DIR            Path to the SDK installation directory"
	@echo "  SYSCONFIG_ARTIFACT Path to the SysConfig output directory"
	@echo "  BUILD_DIR          Path to the compiled output directory"
	@echo "  BUILD_ARTIFACT     Path to the compiled output file (.out)"
	@echo "  TOOLBOX_DIR        Path to the SimpleLink WiFi Toolbox installation directory"
	@echo ""
	@echo "$(COLOR_GREEN)Targets:$(COLOR_RESET)"
	@echo "  all                Build all images"
	@echo "  clean              Remove all generated artifacts"
	@echo "  help               Show this help message"
	@echo ""