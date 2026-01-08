/*
 * Copyright (c) 2024-2025, Texas Instruments Incorporated - http://www.ti.com
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 *
 * *  Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 *
 * *  Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 *
 * *  Neither the name of Texas Instruments Incorporated nor the names of
 *    its contributors may be used to endorse or promote products derived
 *    from this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
 * THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
 * PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR
 * CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
 * EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
 * PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS;
 * OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY,
 * WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR
 * OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
 * EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 */

/*
 *  ======== ActionReq.syscfg.js ========
 */

"use strict";
let Common = system.getScript("/ti/common/Common.js");

let logError = Common.logError;
var UDIDRegex = new RegExp("^([0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]-){3}([0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F])$");
var verRegex = /^(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d).(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d).(?:6553[0-5]|655[0-2]\d|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]?\d{1,4}).(?:429496729[0-5]|42949672[0-8]\d|4294967[0-1]\d{2}|429496[0-6]\d{3}|42949[0-5]\d{4}|4294[0-8]\d{5}|429[0-3]\d{6}|42[0-8]\d{7}|4[01]\d{8}|[1-9]?\d{1,9})$/;

let showGroupConfig = system.utils.showGroupConfig;
let hideGroupConfig = system.utils.hideGroupConfig;

function updateUI(inst, ui) {

    ui.secondary_tbl.hidden = !inst.ota;
    ui.secondary_vendor_image.hidden = !inst.ota;
    //ui.secondary_vendor_sbl.hidden = !inst.ota;
    ui.secondary_ti_wsoc.hidden = !inst.ota;
    //ui.secondary_ti_wsoc_bl2.hidden = !inst.ota;

    ui.fuse_programming_instruction_update_verify.hidden = !inst.fuse_programming_instruction_update;
    ui.flash_factory_reset_verify.hidden = !inst.flash_factory_reset;
    ui.boot_sector_validate.hidden = !inst.boot_sector;

    /*ti bl*/
    ui.primary_tbl_validate.hidden = !inst.primary_tbl;
    ui.secondary_tbl_validate.hidden = !inst.secondary_tbl;
    /*vendor img*/
    ui.primary_vendor_image_validate.hidden = !inst.primary_vendor_image;
    ui.primary_vendor_image_version.hidden = !inst.primary_vendor_image;

    ui.secondary_vendor_image_validate.hidden = !inst.secondary_vendor_image;
    ui.secondary_vendor_image_version.hidden = !inst.secondary_vendor_image;
    /*vendor sbl*/
    //ui.primary_vendor_sbl_validate.hidden = !inst.primary_vendor_sbl;
    //ui.secondary_vendor_sbl_validate.hidden = !inst.secondary_vendor_sbl;
    /*ti wsoc*/
    ui.primary_ti_wsoc_validate.hidden = !inst.primary_ti_wsoc;
    ui.primary_wsoc_image_version.hidden = !inst.primary_ti_wsoc;

    ui.secondary_ti_wsoc_validate.hidden = !inst.secondary_ti_wsoc;
    ui.secondary_wsoc_image_version.hidden = !inst.secondary_ti_wsoc;
    /*ti wsoc bl2*/
    //ui.primary_ti_wsoc_bl2_validate.hidden = !inst.primary_ti_wsoc_bl2;
    //ui.secondary_ti_wsoc_bl2_validate.hidden = !inst.secondary_ti_wsoc_bl2;
    /*ti ps*/
    //ui.protected_storage_validate.hidden = !inst.protected_storage;

}
/*!
 * Action requests configurables.
 */
let config = [
    {
        displayName: "Device Level Parameters",
        description: 'Device information',
        config: [
            {
                name: "ota",
                displayName: "OTA Enabled",
                longDescription: "Dependent on Memory Map Configurator settings",
                default: false,
                hidden: true
            },
            {
                name: "udid",
                displayName: "UDID",
                longDescription: "UDID Number. Example : 0123-4567-89AB-0011",
                default: ""
            },
            {
                name: "public_key_file",
                displayName: "Public Key Path",
                longDescription: "Set public key (PEM) path",
                default: "",
                fileFilter: ".pem",
                hidden: true
            },
            {
                name: "activation_type",
                displayName: "Activation Type",
                default: "sdk_example_key",
                options: [
                    { name: "vendor_key", displayName: "Vendor Key", description: "" },
                    { name: "sdk_example_key", displayName: "SDK Example Key", description: "" },
                    { name: "authentication_bypass", displayName: "Authentication Bypass", description: "" }
                ]
            }
        ],
        collapsed: false
    },
    {
        displayName: "Programming",
        description: "Images for programming",
        config: [
            {
                displayName: "Selection",
                description: "Select images for programming",
                config: [
                    {
                        name: "fuse_programming_instruction_update",
                        displayName: "Fuse Programming Instructions",
                        default: false,
                        //readOnly: true,
                        hidden: true,
                        onChange: updateUI
                    },
                    {
                        name: "flash_factory_reset",
                        displayName: "Flash Factory Reset",
                        default: false,
                        onChange: updateUI
                    },
                    {
                        name: "boot_sector",
                        displayName: "Boot Sector",
                        default: true,
                        onChange: updateUI
                    },
                    {
                        name: "primary_tbl",
                        displayName: "TI Primary BL Image",
                        default: true,
                        onChange: updateUI
                    },
                    {
                        name: "secondary_tbl",
                        displayName: "TI Secondary BL Image",
                        longDescription: "Requires OTA to be enabled in Memory Map Configurator",
                        default: false,
                        //readOnly: false,
                        hidden: true,
                        onChange: updateUI
                    },
                    {
                        name: "primary_vendor_image",
                        displayName: "Vendor Primary Image",
                        default: true,
                        onChange: (inst, ui) => {
                            if (inst.primary_vendor_image === true && inst.secondary_vendor_image === true) {
                                inst.secondary_vendor_image = false;
                                ui.secondary_vendor_image_validate.hidden = true;
                                ui.secondary_vendor_image_version.hidden = true;
                            }
                            updateUI(inst, ui);
                        }
                    },
                    {
                        name: "primary_vendor_image_version",
                        displayName: "Primary Vendor Image Version",
                        default: "0.0.0.1",
                        hidden: false

                    },
                    {
                        name: "secondary_vendor_image",
                        displayName: "Vendor Secondary Image",
                        longDescription: "Requires OTA to be enabled in Memory Map Configurator",
                        default: false,
                        hidden: true,
                        onChange: (inst, ui) => {
                            if (inst.secondary_vendor_image === true && inst.primary_vendor_image === true) {
                                inst.primary_vendor_image = false;
                                ui.primary_vendor_image_validate.hidden = true;
                                ui.primary_vendor_image_version.hidden = true;
                            }
                            updateUI(inst, ui);
                        }
                    },
                    {
                        name: "secondary_vendor_image_version",
                        displayName: "Secondary Vendor Image Version",
                        default: "0.0.0.1",
                        hidden: true
                    },
                    {
                        name: "primary_vendor_sbl",
                        displayName: "Vendor Primary BL Image",
                        default: false,
                        hidden: true,
                        //readOnly: true,
                        onChange: updateUI
                    },
                    {
                        name: "secondary_vendor_sbl",
                        displayName: "Vendor Secondary BL Image",
                        default: false,
                        hidden: true,
                        //readOnly: true,
                        onChange: updateUI
                    },
                    {
                        name: "primary_ti_wsoc",
                        displayName: "TI Primary WSOC Image",
                        default: true,
                        hidden: false,
                        onChange: updateUI
                    },
                    {
                        name: "primary_wsoc_image_version",
                        displayName: "Primary WSoC Image Version",
                        default: "",
                        hidden: true
                    },
                    {
                        name: "secondary_ti_wsoc",
                        displayName: "TI Secondary WSOC Image",
                        longDescription: "Requires OTA to be enabled in Memory Map Configurator",
                        default: false,
                        hidden: true,
                        onChange: updateUI
                    },
                    {
                        name: "secondary_wsoc_image_version",
                        displayName: "Secondary WSoC Image Version",
                        default: "",
                        hidden: true
                    },
                    {
                        name: "primary_ti_wsoc_bl2",
                        displayName: "TI Primary WSOC BL2 Image",
                        default: false,
                        hidden: true,
                        //readOnly: true,
                        onChange: updateUI
                    },
                    {
                        name: "secondary_ti_wsoc_bl2",
                        displayName: "TI Secondary WSOC BL2 Image",
                        default: false,
                        hidden: true,
                        readOnly: true,
                        onChange: updateUI
                    },
                    {
                        name: "protected_storage",
                        displayName: "Protected Storage",
                        default: false,
                        hidden: true,
                        readOnly: true,
                        onChange: updateUI
                    }
                ],
                collapsed: false
            },
            {
                displayName: "Validation",
                description: "Validate images after programming",
                config: [
                    {
                        name: "fuse_programming_instruction_update_verify",
                        displayName: "Fuse Programming Instructions",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "flash_factory_reset_verify",
                        displayName: "Flash Factory Reset",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "boot_sector_validate",
                        displayName: "Boot Sector",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "primary_tbl_validate",
                        displayName: "TI Primary BL Image",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "secondary_tbl_validate",
                        displayName: "TI Secondary BL Image",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "primary_ti_wsoc_validate",
                        displayName: "TI Primary WSOC Image",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "secondary_ti_wsoc_validate",
                        displayName: "TI Secondary WSOC Image",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "primary_ti_wsoc_bl2_validate",
                        displayName: "TI Primary WSOC BL2 Image",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "secondary_ti_wsoc_bl2_validate",
                        displayName: "TI Secondary WSOC BL2 Image",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "primary_vendor_image_validate",
                        displayName: "Vendor Primary Image",
                        hidden: false,
                        default: false
                    },
                    {
                        name: "secondary_vendor_image_validate",
                        displayName: "Vendor Secondary Image",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "primary_vendor_sbl_validate",
                        displayName: "Vendor Primary BL Image",
                        hidden: true,
                        readOnly: true,
                        default: false
                    },
                    {
                        name: "secondary_vendor_sbl_validate",
                        displayName: "Vendor Secondary BL Image",
                        readOnly: true,
                        hidden: true,
                        default: false
                    },
                    {
                        name: "protected_storage_validate",
                        displayName: "Protected Storage",
                        hidden: true,
                        default: false
                    }
                ],
                collapsed: false
            }
        ],
        collapsed: false
    },
    {
        displayName: "Debug",
        description: "Set debug options",
        config: [
            {
                name: "debug_bypass_enable",
                displayName: "Enable Debug Bypass",
                hidden: false,
                default: false,
                onChange: (inst, ui) => {
                    if (inst.debug_bypass_enable) {
                        showGroupConfig("Vendor_Debug_Bypass_Settings", inst, ui);
                    } else {
                        hideGroupConfig("Vendor_Debug_Bypass_Settings", inst, ui);
                    }
                }
            },
            {
                name: "efuse_bypass_enable",
                displayName: "Enable Efuse Bypass",
                hidden: false,
                default: false,
                onChange: (inst, ui) => {
                    if (inst.efuse_bypass_enable) {
                        showGroupConfig("Efuse_Bypass_Settings", inst, ui);
                    } else {
                        hideGroupConfig("Efuse_Bypass_Settings", inst, ui);
                    }
                }
            },
            {
                name: "sec_conf_bypass_enable",
                displayName: "Enable Security Bypass",
                hidden: false,
                default: false,
                onChange: (inst, ui) => {
                    if (inst.sec_conf_bypass_enable) {
                        showGroupConfig("Security_Bypass_Settings", inst, ui);
                    } else {
                        hideGroupConfig("Security_Bypass_Settings", inst, ui);
                    }
                }
            },
            {
                name: "vendor_boot_policy_bypass_enable",
                displayName: "Enable Vendor Boot Policy Bypass",
                default: false,
                hidden: false,
                onChange: (inst, ui) => {
                    if (inst.vendor_boot_policy_bypass_enable) {
                        showGroupConfig("Vendor_Boot_Policy_Bypass_Settings", inst, ui);
                    } else {
                        hideGroupConfig("Vendor_Boot_Policy_Bypass_Settings", inst, ui);
                    }
                }
            },
            {
                displayName: "Vendor Debug Execution and Operation",
                config: [
                    {
                        name: "m33_halt_or_run",
                        displayName: "M33 Halt Or Run",
                        default: "halt",
                        options: [
                            { name: "halt", displayName: "Halt", description: `Halt=till JTAG is connected (M33 needs to wait in a loop/CPU halt till debugger connects) ` },
                            { name: "run", displayName: "Run", description: `M33 will run with open interface` }
                        ]
                    },
                    {
                        name: "clear_errors_scratchpad",
                        displayName: "Clear Errors Scratchpad",
                        hidden: false,
                        default: false
                    }

                ],
                collapsed: false
            },
            {
                name: "Vendor_Debug_Bypass_Settings",
                displayName: "Vendor Debug Bypass Settings",
                config: [
                    {
                        name: "full_open_all_vendors_debug",
                        displayName: "Full Open All Vendors Debug",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "full_open_vendors_all_ns_debug",
                        displayName: "Full Open Vendors All NS Debug",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "full_open_vendors_all_s_debug",
                        displayName: "Full Open Vendors All S Debug",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "partial_open_all_vendors_debug",
                        displayName: "Partial Open All Vendors Debug",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "partial_open_vendors_all_ns_debug",
                        displayName: "Partial Open Vendors All NS Debug",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "partial_open_vendors_all_s_debug",
                        displayName: "Partial Open Vendors All S Debug",
                        default: false,
                        hidden: true
                    }
                ]
            },
            {
                name: "Efuse_Bypass_Settings",
                displayName: "Efuse Bypass Settings",
                config: [
                    {
                        name: "efuse_crc_validation_bypass",
                        displayName: "Vendor EFuse CRC Validation",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "rollback_validation_bypass",
                        displayName: "Vendor Rollback Validation",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "otfde_protection_bypass",
                        displayName: "Vendor OTFDE Validation",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "security_Failure_Behavioral_bypass",
                        displayName: "Vendor Security Failure Behavioral",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "primary_rot_switching_to_secondary_bypass",
                        displayName: "Vendor Primary ROT Switch Bypass",
                        description: "Vendor Primary ROT Switching to Secondary Bypass",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "crc_efuse_validation_bypass",
                        displayName: "Vendor CRC EFuse Validation",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "non_crc_efuse_validation_otp_bypass",
                        displayName: "Vendor Non CRC EFuse Validation",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "non_crc_efuse_mismatch_bypass",
                        displayName: "Vendor Non CRC EFuse Mismatch",
                        default: false,
                        hidden: true
                    }
                ]
            },
            {
                name: "Security_Bypass_Settings",
                displayName: "Security Bypass Settings",
                config: [
                    {
                        name: "second_container_validation_bypass",
                        displayName: "Vendor Second Container Validation",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "security_policy_bypass",
                        displayName: "Vendor Security Policy",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "soc_boot_configurations_bypass",
                        displayName: "Vendor SOC Boot Configurations",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "host_boot_configurations_bypass",
                        displayName: "Vendor Host Boot Configurations",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "soc_security_configuration_bypass",
                        displayName: "Vendor SOC Security Configurations",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "host_security_configuration_bypass",
                        displayName: "Vendor Host Security Configurations",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "host_services_irq_configurations_bypass",
                        displayName: "Host Services IRQ Configurations",
                        default: false,
                        hidden: true
                    }
                ]
            },
            {
                name: "Vendor_Boot_Policy_Bypass_Settings",
                displayName: "Vendor Boot Policy Bypass Settings",
                config: [
                    {
                        name: "host_boot_done_set_bypass",
                        displayName: "Host Boot Done Set",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "host_peripherals_lock_set_bypass",
                        displayName: "Host Peripherals Lock Set",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "icache_configurations_lock_set_bypass",
                        displayName: "ICACHE Configurations Lock Set",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "m33_memory_partitioning_lock_set_bypass",
                        displayName: "M33 Memory Partitioning Lock Set",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "memss_mode_and_firewall_lock_set_bypass",
                        displayName: "MEMSS Memory Partitioning Lock Set",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "dma_channel_owner_lock_set_bypass",
                        displayName: "DMA Channel Owner Lock Set",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "core_events_lock_set_bypass",
                        displayName: "Core Events Lock Set",
                        default: false,
                        hidden: true
                    },
                    {
                        name: "otfde_region_lock_bypass",
                        displayName: "OTFDE Region Lock Set",
                        default: false,
                        hidden: true
                    }
                ]
            }
        ]
    },
    {
        displayName: "Query",
        description: "Select report options",
        config: [
            {
                name: "boot_sector_query",
                displayName: "Boot Sector",
                default: false
            },
            {
                name: "primary_ti_bootloader_query",
                displayName: "TI Primary BL",
                default: false
            },
            {
                name: "secondary_ti_bootloader_query",
                displayName: "TI Secondary BL",
                hidden: false,
                readOnly: true,
                default: false
            },
            {
                name: "primary_vendor_image_query",
                displayName: "Vendor Primary",
                default: false
            },
            {
                name: "secondary_vendor_image_query",
                displayName: "Vendor Secondary",
                hidden: false,
                readOnly: true,
                default: false
            },
            {
                name: "primary_vendor_sbl_query",
                displayName: "Vendor Primary BL",
                hidden: false,
                readOnly: true,
                default: false
            },
            {
                name: "secondary_vendor_sbl_query",
                displayName: "Vendor Secondary BL",
                readOnly: true,
                hidden: false,
                default: false
            },
            {
                name: "primary_ti_wsoc_query",
                displayName: "TI Primary WSOC",
                hidden: false,
                default: false
            },
            {
                name: "secondary_ti_wsoc_query",
                displayName: "TI Secondary WSOC",
                hidden: false,
                readOnly: true,
                default: false
            },
            {
                name: "primary_ti_wsoc_bl2_query",
                displayName: "TI Primary WSOC BL2",
                hidden: false,
                readOnly: true,
                default: false
            },
            {
                name: "secondary_ti_wsoc_bl2_query",
                displayName: "TI Secondary WSOC BL2",
                hidden: false,
                readOnly: true,
                default: false
            },
            {
                name: "protected_storage_query",
                displayName: "Protected Storage",
                hidden: false,
                default: false
            },

        ]
    },
    {
        displayName: "RMA Activation",
        config: [
            {
                displayName: "Selection",
                config: [
                    {
                        name: "vendor_rot_fuses",
                        displayName: "Invalidate Vendor ROT Fuses",
                        default: false,
                        hidden: true,
                        onChange: (inst, ui) => {
                            inst.vendor_rot_fuses_validate = inst.vendor_rot_fuses;
                        }
                    },
                    {
                        name: "vendor_other_fuses",
                        displayName: "Invalidate Other Vendor Fuses",
                        default: false,
                        hidden: true,
                        onChange: (inst, ui) => {
                            inst.vendor_other_fuses_validate = inst.vendor_other_fuses;
                        }
                    },
                    {
                        name: "vendor_all_components",
                        displayName: "Invalidate Vendor Components",
                        default: false,
                        hidden: true,
                        onChange: (inst, ui) => {
                            inst.vendor_all_components_validate = inst.vendor_all_components;
                        }
                    },
                    {
                        name: "internal_memory",
                        displayName: "Invalidate Internal Memory",
                        default: false,
                        hidden: true,
                        onChange: (inst, ui) => {
                            inst.internal_memory_validate = inst.internal_memory;
                        }
                    }

                ],
                collapsed: false
            },
            {
                displayName: "Validation",
                config: [
                    {
                        name: "vendor_rot_fuses_validate",
                        displayName: "Invalidate Vendor ROT Fuses",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "vendor_other_fuses_validate",
                        displayName: "Invalidate Other Vendor",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "vendor_all_components_validate",
                        displayName: "Invalidate Vendor Components",
                        hidden: true,
                        default: false
                    },
                    {
                        name: "internal_memory_validate",
                        displayName: "Invalidate Internal Memory",
                        hidden: true,
                        default: false
                    }
                ]
            }
        ]
    }
];

let dependencies = {
    modules: { "/ti/memoryconfig/MemoryConfigurator/Mem_cfg": ["update_boot_sector", "ota"] },
    onModuleChanged: function (inst, depInst) {
        if (depInst) {
            inst.boot_sector = depInst.update_boot_sector;
            inst.primary_vendor_image = depInst.update_boot_sector;
            inst.primary_ti_wsoc = depInst.update_boot_sector;
            inst.primary_tbl = depInst.update_boot_sector;

            inst.ota = depInst.ota;


            if (inst.ota === false) {
                inst.secondary_tbl = false;
                inst.secondary_vendor_image = false;
                inst.primary_vendor_image = true;
                //inst.secondary_vendor_sbl = false; //readOnly
                inst.secondary_ti_wsoc = false;
                //inst.secondary_ti_wsoc_bl2 = false;//readOnly
            }
            updateUI(inst, inst.$uiState);
        }
    },
};


/*!
 * Validate this module's configuration
 *
 * @param inst       - Instance to be validated
 * @param validation - Issue reporting object
 *
 */
function validate(inst, validation) {
    if (!UDIDRegex.test(inst.udid) && (inst.udid.length > 0)) {
        logError(validation, inst, "udid", 'Wrong UDID format. Should be "XXXX-XXXX-XXXX-XXXX"\n');
    }

    if (!verRegex.test(inst.primary_vendor_image_version) && (inst.primary_vendor_image_version.length > 0)) {
        logError(validation, inst, "primary_vendor_image_version", 'Invalid version. Format: X.X.X.X (0–255.0–255.0–65535.0–4294967295) \n');
    }

    if (!verRegex.test(inst.secondary_vendor_image_version) && (inst.secondary_vendor_image_version.length > 0)) {
        logError(validation, inst, "secondary_vendor_image_version", 'Invalid version. Format: X.X.X.X (0–255.0–255.0–65535.0–4294967295) \n');
    }

    if (inst.primary_wsoc_image_version != 0 && !verRegex.test(inst.primary_wsoc_image_version)) {
        logError(validation, inst, "primary_wsoc_image_version", 'Invalid version. Format: X.X.X.X (0–255.0–255.0–65535.0–4294967295) \n');
    }

    if (inst.secondary_wsoc_image_version != 0 && !verRegex.test(inst.secondary_wsoc_image_version)) {
        logError(validation, inst, "secondary_wsoc_image_version", 'Invalid version. Format: X.X.X.X (0–255.0–255.0–65535.0–4294967295) \n');
    }

    // Validate if full flash erase shosen, boot sector and tbl must be set
    if (inst.flash_factory_reset && (!inst.boot_sector || !(inst.primary_tbl || inst.secondary_tbl))) {
        logError(validation, inst, "flash_factory_reset", "Full flash erase before programming requires Boot Sector and primary or secondary TI Bootloader\n");
    }

}

let base = {
    displayName: "Action Requests",
    alwaysShowLongDescription: true,
    longDescription: "Action Requests module - selecting of images that will be programmed and verified",
    moduleStatic: {
        config: config,
        validate: validate,
        dependencies: dependencies
    }
};

exports = base;