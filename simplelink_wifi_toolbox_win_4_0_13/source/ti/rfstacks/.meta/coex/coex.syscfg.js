/*
 * Copyright (c) 2022-2024, Texas Instruments Incorporated - http://www.ti.com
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
 *  ======== multip.syscfg.js ========
 */

"use strict";
/* get Common /ti/drivers utility functions */
let Common   = system.getScript("/ti/common/Common.js");
let logError = Common.logError;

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

    if(inst.CoexType == 0){
        hideOption("ExtSoC_min_grant_time")
        hideOption("ExtSoC_max_grant_time")
        hideOption("ExtSoC_grant_polarity")
        showOption("ExtSoC_request_polarity")
        hideOption("ExtSoC_priority_polarity")
        hideOption("ExtSoC_to_wifi_grant_delay")
        hideOption("ExtSoC_to_ble_grant_delay")
    }else if (inst.CoexType == 1){
        showOption("ExtSoC_min_grant_time")
        showOption("ExtSoC_max_grant_time")
        showOption("ExtSoC_grant_polarity")
        hideOption("ExtSoC_request_polarity")
        hideOption("ExtSoC_priority_polarity")
        hideOption("ExtSoC_to_wifi_grant_delay")
        hideOption("ExtSoC_to_ble_grant_delay")
    }else if (inst.CoexType == 2){
        showOption("ExtSoC_min_grant_time")
        showOption("ExtSoC_max_grant_time")
        showOption("ExtSoC_grant_polarity")
        showOption("ExtSoC_request_polarity")
        showOption("ExtSoC_to_wifi_grant_delay")
        showOption("ExtSoC_to_ble_grant_delay")
        hideOption("ExtSoC_priority_polarity")
    }else{
        showOption("ExtSoC_min_grant_time")
        showOption("ExtSoC_max_grant_time")
        showOption("ExtSoC_grant_polarity")
        showOption("ExtSoC_request_polarity")
        showOption("ExtSoC_to_wifi_grant_delay")
        showOption("ExtSoC_to_ble_grant_delay")
        showOption("ExtSoC_priority_polarity")
    }
}

let config = [
    {
        name            : "CoExHeader",
        displayName     : "CoEX Enable",
        hidden          : true,
        default         : true
    },
    {
        displayName : "CoEx",
        config :[
            {
                name            : "CoexBLE",
                displayName     : "BLE",
                hidden          : true,
                default         : 1,
                options     :[
                    {name : 0     ,displayName : `Disconnected`},
                    {name : 1     ,displayName : `Connected`}
                ]
            },
            {
                name            : "Is_ExtSoC_Connected",
                displayName     : "External SoC",
                default         : 0,
                hidden          : true,
                options     :[
                    {name : 0     ,displayName : `Disconnected`},
                    {name : 1     ,displayName : `Connected`}
                ]
            },
            {
                name            : "CoexPriority",
                displayName     : "CoEx Priority",
                hidden          : true,
                default         : 0,
            },
        ],
        collapsed : false
    },
    {
        displayName : "CoEx I/F Type ",
        config :[
            {
                name            : "CoexType",
                displayName     : "Type",
                default         : 0,
                options     :[
                    {name : 0     ,displayName : `1W-M`},
                    {name : 1     ,displayName : `1W-S`},
                    {name : 2     ,displayName : `2W`},
                    {name : 3     ,displayName : `3W`}
                ],
                onChange: (inst, ui) => {
                    updateUIConfigs(inst, ui);
                }
            },
            {
                displayName : "External SoC CoEX",
                config :[
                    {
                        name            : "ExtSoC_t2_time",
                        displayName     : "T2 Time for External SoC",
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0x5
                    },
                    {
                        name            : "ExtSoC_min_grant_time",
                        displayName     : "Minimum Grant Time for External SoC",
                        displayFormat   : { radix: "hex"},
                        hidden          : true,
                        range           : [0, 0xFF],
                        default         : 0x96
                    },

                    {
                        name            : "ExtSoC_max_grant_time",
                        displayName     : "Maximum Available Grant Time for External SoC",
                        hidden          : true,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFFFF],
                        default         : 0x3fff
                    },
                    {
                        name            : "ExtSoC_to_wifi_grant_delay",
                        displayName     : "Maximum Time for Changing the Grant from External SoC to WiFi",
                        displayFormat   : { radix: "hex"},
                        hidden          : true,
                        range           : [0, 0xFF],
                        default         : 0x1e
                    },
                    {
                        name            : "ExtSoC_to_ble_grant_delay",
                        displayName     : "Maximum Time for Changing the Grant from External SoC to BLE",
                        displayFormat   : { radix: "hex"},
                        hidden          : true,
                        range           : [0, 0xFF],
                        default         : 0x23
                    }, {
                        name            : "ExtSoC_grant_polarity",
                        displayName     : "External SoC Grant Polarity",
                        hidden          : true,
                        default         : 1,
                        options     :[
                            {name : 0     ,displayName : `Active Low`},
                            {name : 1     ,displayName : `Active High`}
                        ]
                    },
                    {
                        name            : "ExtSoC_request_polarity",
                        displayName     : "External SoC Request Polarity",
                        hidden          : false,
                        default         : 1,
                        options     :[
                            {name : 0     ,displayName : `Active Low`},
                            {name : 1     ,displayName : `Active High`}
                        ]
                    },
                    {
                        name            : "ExtSoC_priority_polarity",
                        displayName     : "External SoC Priority Polarity",
                        hidden          : true,
                        default         : 1,
                        options     :[
                            {name : 0     ,displayName : `Active Low`},
                            {name : 1     ,displayName : `Active High`}
                        ]
                    }
                ],
                collapsed : false
            }
        ],
        collapsed : false
    },

];

/*!
 * Validate this module's configuration
 *
 * @param inst       - instance to be validated
 * @param validation - Issue reporting object
 *
 */
function validate(inst, validation) {

}

/*
 *  ======== pinmuxRequirements ========
 *  Control CoEx pin usage by the user specified dataDirection.
 *
 *  param inst      - Multi protocol instance
 *
 *  returns req[] - array of requirements needed by inst
 */

function pinmuxRequirements(inst)
{
    let grant = {
        name            : "coex_grant",
        displayName     : "CoEx_Grant",
        interfaceNames  : ["GRANT"]
    };
    let request = {
        name            : "coex_request",
        displayName     : "CoEx_Request",
        interfaceNames  : ["REQ"]
    };
    let priority = {
        name            : "coex_priority",
        displayName     : "CoEx_Priority",
        interfaceNames  : ["PRIORITY"]
    };
    let resources = [];
    if(inst.CoexType == 0){        //1W-M
        resources.push(request);
    }else if (inst.CoexType == 1){ //1W-S
        resources.push(grant);
    }else if (inst.CoexType == 2){ //2W
        resources.push(request);
        resources.push(grant);
    }else{                          //3W
        resources.push(request);                   
        resources.push(grant);
        resources.push(priority);
    }
    
    
   
    let coex = {
        name          : "CoEx",
        displayName   : "CoEx Peripheral",
        interfaceName : "COEX",
        resources     : resources,
        signalTypes   : {
            grant         : ['GRANT'   ],
            request       : ['REQ'     ],
            priority      : ['PRIORITY']
        }
    };

    return [coex];
    
}

/*
 *  ======== moduleInstances ========
 *  returns PIN instances
 */
function moduleInstances(inst)
{
    let instances = [ ]

    let grant = {
        name        : "CoexGrantPinInstance",
        displayName : "GRANT Pin Configuration",
        moduleName  : "/ti/drivers/GPIO", // do we use PIO here?
        collapsed   : false,
        requiredArgs: {
            parentInterfaceName     : "xspi"  ,
            parentSignalName        : "GRANT"   ,
            mode                    : "Output",
            parentSignalDisplayName : "GRANT"
        },
        args: {
            $name               : "CONFIG_GPIO_COEX_GRANT",
            outputStrength      : "High",
            initialOutputState  : "High",
            pull                : "None"
        }
    }
    instances.push(grant);

    return instances;
}

let base = {
    displayName   : "Co-Ex",
	moduleStatic: {
    //pinmuxRequirements:pinmuxRequirements,
    //moduleInstances:moduleInstances, TBD (Coex or GPIO)
    config        : config,
    validate      : validate
	}
};

exports = base;