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
 *  ======== antenna.syscfg.js ========
 */

"use strict";
let Common   = system.getScript("/ti/common/Common.js");
let logError = Common.logError;
let showGroupConfig = system.utils.showGroupConfig;
let hideGroupConfig = system.utils.hideGroupConfig;

function updateUIConfigs(inst, ui)
{
    if (inst.wifi_ant_diversity){
        showGroupConfig("WiFi_Antenna_Diversity_Settings", inst, ui)
    }else {
        hideGroupConfig("WiFi_Antenna_Diversity_Settings", inst, ui)
    }
    if (inst.ble_ant_diversity){
        hideGroupConfig("BLE_Antenna_Diversity_Settings", inst, ui)
    }else {
        hideGroupConfig("BLE_Antenna_Diversity_Settings", inst, ui)
    }
}

let config = [
    {
        name            : "wifi_ant_diversity",
        displayName     : "Wi-Fi Antenna Diversity" ,
        default         : true,
        hidden          : true,
        onChange: (inst, ui) => {
            updateUIConfigs(inst, ui);
        }
    },
    {
        name            : "ble_ant_diversity",
        displayName     : "BLE Antenna Diversity" ,
        default         : false,
        hidden          : true,
        onChange: (inst, ui) => {
            updateUIConfigs(inst, ui);
        }
    },
    {
        name : "WiFi_Antenna_Diversity_Settings",
        displayName : "Wi-Fi Antenna Diversity Settings",
        config :[
            {
                name            : `DefaultAntennaWiFi`,
                displayName     : `DefaultAntenna`,
                longDescription : `Default antenna to use: 0/1`,
                description     : `Default antenna to use: 0/1`,
                displayFormat   : { radix: "hex"},
                range           : [0, 1],
                default         : 0
            },
            {
                name            : `NumOfAntennasWiFi`,
                displayName     : `Number of Antennas`,
                description     : `Number of antennas on board. Two for diversity.`,
                default         : 1,
                options         :[
                    {name : 1     ,displayName : `Single antenna`},
                    {name : 2     ,displayName : `Two antennas`}
                ]
            }
        ],
        collapsed : false
    },
    {
        name : "BLE_Antenna_Diversity_Settings",
        displayName : "BLE Antenna Diversity Settings",
        config :[
            {
                name            : `DefaultAntennaBLE`,
                displayName     : `DefaultAntenna`,
                longDescription : `Default antenna to use: 0/1`,
                description     : `Default antenna to use: 0/1`,
                displayFormat   : { radix: "hex"},
                hidden          : true,
                range           : [0, 1],
                default         : 0
            },
            {
                name            : `NumOfAntennasBLE`,
                displayName     : `Number of Antennas`,
                description     : `Number of antennas on board. Two for diversity.`,
                default         : 1,
                hidden          : true,
                options         :[
                    {name : 1     ,displayName : `Single antenna`},
                    {name : 2     ,displayName : `Two antennas`}
                ]
            }
        ],
        collapsed : false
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

}

/*
 *  ======== pinmuxRequirements ========
 *  Control Atenna pin usage by the user specified dataDirection.
 *
 *  param inst      - Antenna instance
 *
 *  returns req[] - array of requirements needed by inst
 */

function pinmuxRequirements(inst)
{
    let ant0 = {
        name            : "ant0",
        displayName     : "ANT0",
        interfaceNames  : ["0"]
    };
    let ant1 = {
        name            : "ant1",
        displayName     : "Ant1",
        interfaceNames  : ["1"]
    };
    let ant2 = {
        name            : "ant2",
        displayName     : "Ant2",
        interfaceNames  : ["2"]
    };
    let ant3 = {
        name            : "ant3",
        displayName     : "Ant3",
        interfaceNames  : ["3"]
    };

    let resources = [];
    

    switch(getNumOfAnt(inst)){
        case 1 : 
            resources.push(ant0);
            break;
        case 2 : 
            resources.push(ant0);
            resources.push(ant1);
            break;
        case 3 : 
            resources.push(ant0);
            resources.push(ant1);
            resources.push(ant2);
            break;
        case 4 : 
            resources.push(ant0);
            resources.push(ant1);
            resources.push(ant2);
            resources.push(ant3);
            break;
        default:
            break;
    }
   
    let antenna = {
        name          : "antenna",
        displayName   : "Ant Peripheral",
        interfaceName : "ANT",
        resources     : resources,
        signalTypes   : {
            ant0         : ['0'        ],
            ant1         : ['1'        ],
            ant2         : ['2'        ],
            ant3         : ['3'        ]
        }
    };

    return [antenna];
}

function getNumOfAnt(inst){

    if (!inst.wifi_ant_diversity && !inst.ble_ant_diversity){
        return 0
    }
    if (inst.wifi_ant_diversity && !inst.ble_ant_diversity){
        return inst.NumOfAntennasWiFi
    }
    if (!inst.wifi_ant_diversity && inst.ble_ant_diversity){
        return inst.NumOfAntennasBLE
    }
    if (inst.wifi_ant_diversity && inst.ble_ant_diversity){
        return inst.NumOfAntennasBLE + inst.NumOfAntennasWiFi
    }

}
let base = {
    displayName   : "Antenna",
	moduleStatic: {
    //pinmuxRequirements    : pinmuxRequirements,
    config        : config,
    validate      : validate
	}
};

exports = base;