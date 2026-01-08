/*
 * Copyright (c) 2024, Texas Instruments Incorporated - http://www.ti.com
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
 *  ======== Tools.syscfg.js ========
 */

"use strict";
let Common   = system.getScript("/ti/common/Common.js");
var UDIDRegex=new RegExp("^([0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]-){3}([0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F])$");
let logError = Common.logError;
let showGroupConfig = system.utils.showGroupConfig;
let hideGroupConfig = system.utils.hideGroupConfig;

let sdk_dir = "//<SDK_DIR>/";
let sdk_tools_dir = "//<SDK_DIR>/tools/";
let proj_dir = "//<PROJ_DIR>/";
let active_build_dir = "//<ACTIVE_BUILD_DIR>/toolbox/";

let default_unsigned_action_query_request_file_name = `query_action_request.unsign.bin`;
let default_unsigned_action_program_request_file_name = `programming_action_request.unsign.bin`;
let default_unsigned_action_debug_request_file_name = `debug_action_request.unsign.bin`;

let default_uns_vendor_programming_instructions_name = `programming_instructions_image.unsign.bin`;
let default_uns_primary_vendor_image_file_name = `vendor_image.unsign.bin`;
//let default_uns_secondary_vendor_image_file_name = `default_uns_secondary_vendor_image_file_name.bin`;
//let default_uns_vendor_sbl_cntnr_prmr_name = `default_uns_vendor_sbl_cntnr_prmr_name.bin`;
//let default_uns_vendor_sbl_cntnr_sec_name = `default_uns_vendor_sbl_cntnr_sec_name.bin`;

let default_public_key = `ti_demo_keys/rootCA_pubKey.pem`;
let default_private_key = `ti_demo_keys/rootCA_privKey.pem`;

let default_fuse_and_flash_program_instr_request_file_name = `programming_instructions_image.sign.bin`;
let default_primary_tbl_image_file_name = `ti_images/tbl_image.bin`;
//let default_secondary_tbl_image_file_name = `default_secondary_tbl_image_file_name.bin`;

//let default_primary_ti_wsoc_image_file_name = `default_primary_ti_wsoc_image_file_name.bin`;
//let default_secondary_ti_wsoc_image_file_name = `default_secondary_ti_wsoc_image_file_name.bin`;

//let default_rf_tool_image_file_name = `default_rf_tool_image_file_name.bin`;

let default_signed_action_query_request_file_name = `query_action_request.sign.bin`;
let default_signed_action_program_request_file_name = `programming_action_request.sign.bin`;
let default_signed_action_debug_request_file_name = `debug_action_request.sign.bin`;

let default_signed_vendor_programming_instructions_name = `programming_instructions_image.sign.bin`;
let default_signed_primary_vendor_image_file_name = `vendor_image.sign.bin`;
//let default_signed_secondary_vendor_image_file_name = `default_signed_secondary_vendor_image_file_name.bin`;
// let default_signed_vendor_sbl_cntnr_prmr_name = `default_signed_vendor_sbl_cntnr_prmr_name.bin`;
// let default_signed_vendor_sbl_cntnr_sec_name = `default_signed_vendor_sbl_cntnr_sec_name.bin`;

let default_boot_sector_name = `boot_sector_image.bin`;

function updateUIConfigs(inst, ui)
{
    /* Helper function to hide/show option, if it exists */
    let hideOption = (name) => {
        if(name in ui)
        {
            ui[name].hidden = true;
        }
    };

    let showOption = (name) => {
        if(name in ui)
        {
            ui[name].hidden = false;
        }
    };

    
    if (inst.vendor_primary_sbl){
        showOption("vendor_sbl_alternate_image");
    } else {
        hideOption("vendor_sbl_alternate_image");
    }

    if (inst.nvs_enable){
        showGroupConfig("NVS_General_Configuration", inst, ui);
    } else {
        hideGroupConfig("NVS_General_Configuration", inst, ui);
    }

    if (inst.ti_wsoc_primary_container){
        showOption("ti_wsoc_alternate_image");
        showGroupConfig("NVS_Primary_Configuration", inst, ui);
    } else {
        hideOption("ti_wsoc_alternate_image");
        hideGroupConfig("NVS_Primary_Configuration", inst, ui);
    }

    if (inst.ti_wsoc_primary_container && inst.ti_wsoc_alternate_image){
        showGroupConfig("NVS_Secondary_Configuration", inst, ui);
    } else {
        hideGroupConfig("NVS_Secondary_Configuration", inst, ui);
    }

    if (inst.vendor_alternate_image){
        showGroupConfig("Vendor_Secondary_Configuration", inst, ui);
    } else {
        hideGroupConfig("Vendor_Secondary_Configuration", inst, ui);
    }       
      
    if (inst.ti_bl_alternate_image){
        showGroupConfig("Boot_Region_Secondary_Configuration", inst, ui);
    } else {
        hideGroupConfig("Boot_Region_Secondary_Configuration", inst, ui);
    }    
    
    if (inst.vendor_sbl_alternate_image && inst.vendor_primary_sbl){
        showGroupConfig("Main_Code_Region_SBL_Configuration", inst, ui);
    } else {
        hideGroupConfig("Main_Code_Region_SBL_Configuration", inst, ui);
    }
}

function showUnsignedActionReqOutputs(inst, ui, use_default){
    if (use_default){
        inst.unsigned_action_query_request_file = active_build_dir + default_unsigned_action_query_request_file_name;
        inst.unsigned_action_program_request_file = active_build_dir + default_unsigned_action_program_request_file_name;
        inst.unsigned_action_debug_request_file = active_build_dir + default_unsigned_action_debug_request_file_name;
    } else {
        inst.unsigned_action_query_request_file = "";
        inst.unsigned_action_program_request_file = "";
        inst.unsigned_action_debug_request_file = "";
    }
    ui.unsigned_action_query_request_file.readOnly = use_default;
    ui.unsigned_action_program_request_file.readOnly = use_default;
    ui.unsigned_action_debug_request_file.readOnly = use_default;
}

function showUnsignedVendorContainerOutputs(inst, ui, use_default){
    if (use_default){
        inst.uns_vendor_programming_instructions = active_build_dir + default_uns_vendor_programming_instructions_name;
        inst.uns_primary_vendor_image_file = active_build_dir + default_uns_primary_vendor_image_file_name;
        //inst.uns_secondary_vendor_image_file = sdk_dir + default_uns_secondary_vendor_image_file_name;
        //inst.uns_vendor_sbl_cntnr_prmr = sdk_dir + default_uns_vendor_sbl_cntnr_prmr_name;
        //inst.uns_vendor_sbl_cntnr_sec = sdk_dir + default_uns_vendor_sbl_cntnr_sec_name;
    } else {
        inst.uns_vendor_programming_instructions = "";
        inst.uns_primary_vendor_image_file = "";
        //inst.uns_secondary_vendor_image_file = "";
        //inst.uns_vendor_sbl_cntnr_prmr = "";
        //inst.uns_vendor_sbl_cntnr_sec = "";
    }
    ui.uns_vendor_programming_instructions.readOnly = use_default;
    ui.uns_primary_vendor_image_file.readOnly = use_default;
    //ui.uns_secondary_vendor_image_file.readOnly = use_default;
    //ui.uns_vendor_sbl_cntnr_prmr.readOnly = use_default;
    //ui.uns_vendor_sbl_cntnr_sec.readOnly = use_default;
}

function showTBLContainerOutputs(inst, ui, use_default){
    if (use_default){
        inst.fuse_and_flash_program_instr_request = active_build_dir + default_fuse_and_flash_program_instr_request_file_name;
        inst.primary_tbl_image_file = sdk_tools_dir + default_primary_tbl_image_file_name;
        //inst.secondary_tbl_image_file = sdk_dir + default_secondary_tbl_image_file_name;
    } else {
        inst.fuse_and_flash_program_instr_request = "";
        inst.primary_tbl_image_file = "";
        //inst.secondary_tbl_image_file = "";
    }
    ui.fuse_and_flash_program_instr_request.readOnly = use_default;
    ui.primary_tbl_image_file.readOnly = use_default;
    //ui.secondary_tbl_image_file.readOnly = use_default;
}

/*function showWSOCContainerOutputs(inst, ui, use_default){
    if (use_default){
        inst.primary_ti_wsoc_image_file = sdk_dir + default_primary_ti_wsoc_image_file_name;
        inst.secondary_ti_wsoc_image_file = sdk_dir + default_secondary_ti_wsoc_image_file_name;

    } else {
        inst.primary_ti_wsoc_image_file = "";
        inst.secondary_ti_wsoc_image_file = "";

    }
    ui.primary_ti_wsoc_image_file.readOnly = use_default;
    ui.secondary_ti_wsoc_image_file.readOnly = use_default;

}*/
    
/*function showRFToolOutputs(inst, ui, use_default){
    if (use_default){
        inst.rf_tool_image_file = sdk_dir + default_rf_tool_image_file_name;

    } else {
        inst.rf_tool_image_file = "";

    }
    ui.rf_tool_image_file.readOnly = use_default;

}*/

function showSignedActionReqOutputs(inst, ui, use_default){
    if (use_default){
        inst.signed_action_query_request_file = active_build_dir + default_signed_action_query_request_file_name;
        inst.signed_action_program_request_file = active_build_dir + default_signed_action_program_request_file_name;
        inst.signed_action_debug_request_file = active_build_dir + default_signed_action_debug_request_file_name;
    } else {
        inst.signed_action_query_request_file = "";
        inst.signed_action_program_request_file = "";
        inst.signed_action_debug_request_file = "";
    }
    ui.signed_action_query_request_file.readOnly = use_default;
    ui.signed_action_program_request_file.readOnly = use_default;
    ui.signed_action_debug_request_file.readOnly = use_default;
}

function showSignedVendorContainerOutputs(inst, ui, use_default){
    if (use_default){
        inst.signed_vendor_programming_instructions = active_build_dir + default_signed_vendor_programming_instructions_name;
        inst.signed_primary_vendor_image_file = active_build_dir + default_signed_primary_vendor_image_file_name;
        //inst.signed_secondary_vendor_image_file = sdk_dir + default_signed_secondary_vendor_image_file_name;

    } else {
        inst.signed_vendor_programming_instructions = "";
        inst.signed_primary_vendor_image_file = "";
        //inst.signed_secondary_vendor_image_file = "";

    }
    ui.signed_vendor_programming_instructions.readOnly = use_default;
    ui.signed_primary_vendor_image_file.readOnly = use_default;
    //ui.signed_secondary_vendor_image_file.readOnly = use_default;
}

function showBootSectorOutputs(inst, ui, use_default){
    if (use_default){
        inst.boot_sector_image_file = active_build_dir + default_boot_sector_name;

    } else {
        inst.boot_sector_image_file = "";
    }
    ui.boot_sector_image_file.readOnly = use_default;

}
function validate_empty_path(inst, validation, way, path){
    if (inst[way] == 'add_manually' &&  inst[path] === "")
        logError(validation, inst, path, "file was not provided");
}

function showOutputs(inst, ui, object_name){
    switch(object_name){
        case "select_vendor_action_uns_way" : 
        showUnsignedActionReqOutputs(inst, ui, inst.select_vendor_action_uns_way == 'use_default');
            break;
        case "select_vendor_container_uns_way" : 
        showUnsignedVendorContainerOutputs(inst, ui, inst.select_vendor_container_uns_way == 'use_default');
            break;        
        case "select_tbl_container_way" : 
        showTBLContainerOutputs(inst, ui, inst.select_tbl_container_way == 'use_default');
            break;        
        case "select_signed_action_req_way" : 
        showSignedActionReqOutputs(inst, ui, inst.select_signed_action_req_way == 'use_default');
            break; 
        case "select_vendor_container_signed_way" : 
        showSignedVendorContainerOutputs(inst, ui, inst.select_vendor_container_signed_way == 'use_default');
            break;
        case "select_boot_sector_way" : 
        showBootSectorOutputs(inst, ui, inst.select_boot_sector_way == 'use_default');
            break;
    }

}

function showWay(o_name){
return {
    name        : o_name,
    displayName : "Choose File Show Way",
    longDescription : `Choose a way how to show output files.

    - Default     : Filename combined automatically; 

    - Add manually: Set path and file name manually`,
    default     : 'use_default',
    options     : [
        { name:   'use_default'       , displayName: "Use default path" },
        { name:   'add_manually'      , displayName: "Add manually" }
    ],
    onChange: (inst, ui) => {
        showOutputs(inst, ui,o_name);
        }
    
}

}
/*!
 * Tools request configurables.
 */
let config = [
    {
        displayName: "Vendor Container Generation (UnSigned Components) Outputs",
        config: [ 
            {
                displayName: `UnSigned Action REQ`,
                config: [
                    showWay("select_vendor_action_uns_way"),
                    {
                        name            : "unsigned_action_query_request_file",
                        displayName     : "UnSigned Action REQ Query",
                        default         : active_build_dir + default_unsigned_action_query_request_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "unsigned_action_program_request_file",
                        displayName     : "UnSigned Action REQ Programming",
                        default         : active_build_dir + default_unsigned_action_program_request_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "unsigned_action_debug_request_file",
                        displayName     : "UnSigned Action REQ Debug",
                        default         : active_build_dir + default_unsigned_action_debug_request_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    }
                ],
                collapsed : false
            },
            {
                displayName: `UnSigned Vendor Programming Instructions Container`,
                config: [
                    showWay("select_vendor_container_uns_way"),
                    {
                        name            : "uns_vendor_programming_instructions",
                        displayName     : "UnSigned Vendor Programming Instructions Container",
                        default         : active_build_dir + default_uns_vendor_programming_instructions_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "uns_primary_vendor_image_file",
                        displayName     : "UnSigned Vendor Main Primary Container",
                        default         : active_build_dir + default_uns_primary_vendor_image_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "uns_secondary_vendor_image_file",
                        displayName     : "UnSigned Vendor Main Secondary Container",
                        default         : "",
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "uns_vendor_sbl_cntnr_prmr",
                        displayName     : "UnSigned Vendor SBL Primary Container",
                        default         : "",
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "uns_vendor_sbl_cntnr_sec",
                        displayName     : "UnSigned Vendor SBL Secondary Container",
                        default         : "",
                        readOnly        : true,
                        fileFilter		: ".*"
                    }
                ],
                collapsed : false
            },
        ],
        collapsed : false
    },
    {
        displayName: "Signed Vendor Container/Action REQ Generation",
        config: [
            {
                name            : "udid",
                displayName     : "UDID",
                description     : "UDID Number. Example : 0123-4567-89AB-0011",
                default         : ""
            },
            {
                name           : "sig_generation_met",
                displayName    : "Sig Generation Methodology",
                default        : "local",
                readOnly       : true,
                options        : [
                    {name        : "local"  , displayName : "local"},
                    {name        : "remote" , displayName : "remote" }
                ]
            },
            {
                name            : "public_key_file",
                displayName     : "Public Key Path",
                description     : "Set public key (PEM) path",
                default         : sdk_tools_dir + default_public_key,
                fileFilter		: ".pem"
            },
            {
                name            : "private_key_file",
                displayName     : "Private Key Path",
                description     : "Set private key (PEM) path",
                default         : sdk_tools_dir + default_private_key,
                fileFilter		: ".pem"
            }
        ]
    },
    {
        displayName: "Vendor Programming and Debug Paths (Signed Components)",
        config: [
            {
                displayName: `TBL Container`,
                config: [
                    showWay("select_tbl_container_way"),
                    {
                        name            : "fuse_and_flash_program_instr_request",
                        displayName     : "Fuse and Flash Programming Instruction Image",
                        default         : active_build_dir + default_fuse_and_flash_program_instr_request_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "primary_tbl_image_file",
                        displayName     : "Primary TI Bootloader Image",
                        default         : sdk_tools_dir + default_primary_tbl_image_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "secondary_tbl_image_file",
                        displayName     : "Secondary TI Bootloader Image",
                        default         : "",
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                ],
                collapsed : false
            },
            {
                displayName: `WSOC`,
                config: [
                    /*{
                        name        : "select_wsoc_container_way",
                        displayName : "Choose File Show Way",
                        longDescription : `Choose a way how to show output files.
        
                        - Default     : Filename combined automatically; 
        
                        - Add manually: Set path and file name manually`,
                        default     : 'use_default',
                        options     : [
                            { name:   'use_default'       , displayName: "Use default path" },
                            { name:   'add_manually'      , displayName: "Add manually" }
                        ],
                        onChange: (inst, ui) => {
                            showWSOCContainerOutputs(inst, ui, inst.select_wsoc_container_way == 'use_default')
                            }
                        
                    },*/
                    {
                        name            : "primary_ti_wsoc_image_file",
                        displayName     : "Primary TI WSoC Image",
                        default         : "",
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "secondary_ti_wsoc_image_file",
                        displayName     : "Secondary TI WSoC Image",
                        default         : "",
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                ],
                collapsed : false
            },
            /*{
                displayName: `RF`,
                config: [
                    {
                        name        : "select_rf_tool_way",
                        displayName : "Choose File Show Way",
                        longDescription : `Choose a way how to show output files.
        
                        - Default     : Filename combined automatically; 
        
                        - Add manually: Set path and file name manually`,
                        default     : 'use_default',
                        options     : [
                            { name:   'use_default'       , displayName: "Use default path" },
                            { name:   'add_manually'      , displayName: "Add manually" }
                        ],
                        onChange: (inst, ui) => {
                            showRFToolOutputs(inst, ui, inst.select_rf_tool_way == 'use_default')
                            }
                        
                    },
                    {
                        name            : "rf_tool_image_file",
                        displayName     : "RF Tool Image",
                        default         : sdk_dir + default_rf_tool_image_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    }
                ],
                collapsed : false
            },     */ 
            {
                displayName: `Signed Action REQ`,
                config: [
                    showWay("select_signed_action_req_way"),
                    {
                        name            : "signed_action_query_request_file",
                        displayName     : "Signed Action REQ Query",
                        default         : active_build_dir + default_signed_action_query_request_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "signed_action_program_request_file",
                        displayName     : "Signed Action REQ Programming",
                        default         : active_build_dir + default_signed_action_program_request_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "signed_action_debug_request_file",
                        displayName     : "Sign Action REQ Debug",
                        default         : active_build_dir + default_signed_action_debug_request_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    }
                ],
                collapsed : false
            },
            {
                displayName: `Signed Vendor Programming Instructions Container`,
                config: [
                    showWay("select_vendor_container_signed_way"),
                    {
                        name            : "signed_vendor_programming_instructions",
                        displayName     : "Signed Vendor Programming Instruction Image",
                        default         : active_build_dir + default_signed_vendor_programming_instructions_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "signed_primary_vendor_image_file",
                        displayName     : "Signed Primary Vendor Image",
                        default         : active_build_dir + default_signed_primary_vendor_image_file_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "signed_secondary_vendor_image_file",
                        displayName     : "Signed Secondary Vendor Image",
                        default         : "",
                        readOnly        : true,
                        fileFilter		: ".*"
                    },
                    {
                        name            : "primary_vendor_sbl_image_file",
                        displayName     : "Signed Primary Vendor SBL Image",
                        readOnly        : true,
                        default         : "",
                        fileFilter		: ".*"
                    },
                    {
                        name            : "secondary_vendor_sbl_image_file",
                        displayName     : "Signed Secondary Vendor SBL Image",
                        readOnly        : true,
                        default         : "",
                        fileFilter		: ".*"
                    }
                ],
                collapsed : false
            },
            {
                displayName: `Boot Sector`,
                config: [
                    showWay("select_boot_sector_way"),
                    {
                        name            : "boot_sector_image_file",
                        displayName     : "Boot Sector Image",
                        default         : active_build_dir + default_boot_sector_name,
                        readOnly        : true,
                        fileFilter		: ".*"
                    }
                ],
                collapsed : false
            }       
        ]
    }
];

/*!
 * Validate this module's configuration
 *
 * @param inst       - instance to be validated
 * @param validation - Issue reporting object
 *
 */
function validate(inst, validation) {
    if(!UDIDRegex.test(inst.udid) && (inst.udid.length>0))
        {
            logError(validation, inst, "udid", 'Wrong UDID format. Should be "XXXX-XXXX-XXXX-XXXX"\n');
        }
    /*validate_empty_path( inst, validation, "select_vendor_action_uns_way", "unsigned_action_query_request_file");
    validate_empty_path( inst, validation, "select_vendor_action_uns_way", "unsigned_action_program_request_file");
    validate_empty_path( inst, validation, "select_vendor_action_uns_way", "unsigned_action_debug_request_file");
   
    validate_empty_path( inst, validation, "select_vendor_container_uns_way", "uns_vendor_programming_instructions");
    validate_empty_path( inst, validation, "select_vendor_container_uns_way", "uns_primary_vendor_image_file");
    validate_empty_path( inst, validation, "select_vendor_container_uns_way", "uns_secondary_vendor_image_file");
    validate_empty_path( inst, validation, "select_vendor_container_uns_way", "uns_vendor_sbl_cntnr_prmr");
    validate_empty_path( inst, validation, "select_vendor_container_uns_way", "uns_vendor_sbl_cntnr_sec");

    validate_empty_path( inst, validation, "select_tbl_container_way", "fuse_and_flash_program_instr_request");
    validate_empty_path( inst, validation, "select_tbl_container_way", "primary_tbl_image_file");
    validate_empty_path( inst, validation, "select_tbl_container_way", "secondary_tbl_image_file");
    
    validate_empty_path( inst, validation, "select_wsoc_container_way", "primary_ti_wsoc_image_file");
    validate_empty_path( inst, validation, "select_wsoc_container_way", "secondary_ti_wsoc_image_file");

    validate_empty_path( inst, validation, "select_rf_tool_way", "rf_tool_image_file");

    validate_empty_path( inst, validation, "select_signed_action_req_way", "signed_action_query_request_file");
    validate_empty_path( inst, validation, "select_signed_action_req_way", "signed_action_program_request_file");
    validate_empty_path( inst, validation, "select_signed_action_req_way", "signed_action_debug_request_file");

    validate_empty_path( inst, validation, "select_vendor_container_signed_way", "signed_vendor_programming_instructions");
    validate_empty_path( inst, validation, "select_vendor_container_signed_way", "signed_primary_vendor_image_file");
    validate_empty_path( inst, validation, "select_vendor_container_signed_way", "signed_secondary_vendor_image_file");*/
}


let base = {
    displayName   : "Tools and Configurations Generation Flows",
	moduleStatic: {
    config        : config,
    validate      : validate
	}
};

exports = base;