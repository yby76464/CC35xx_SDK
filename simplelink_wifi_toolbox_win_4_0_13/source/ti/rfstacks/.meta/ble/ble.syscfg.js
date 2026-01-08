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
 *  ======== ble.syscfg.js ========
 */

"use strict";
/* get Common /ti/drivers utility functions */
let Common   = system.getScript("/ti/common/Common.js");
let logError = Common.logError;
let showGroupConfig = system.utils.showGroupConfig;
let hideGroupConfig = system.utils.hideGroupConfig;

function updateUIConfigs(inst, ui)
{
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
    if (inst.EnableBle){
        showOption("Default_Tx_Power");
        hideGroupConfig("BLE_Features", inst, ui);
        hideGroupConfig("Profiles_Configurations", inst, ui);
        hideGroupConfig("General_Configuration", inst, ui);
        hideGroupConfig("Bond_Manager", inst, ui);
        hideGroupConfig("Advanced", inst, ui);
        hideGroupConfig("ICall", inst, ui);
        showGroupConfig("Peripheral", inst, ui);
        hideGroupConfig("Connection_Update_Request_Params", inst, ui);
        hideGroupConfig("Broadcaster", inst, ui);
        showGroupConfig("Limits", inst, ui);
        if (inst.BLEUartEnable){
            showGroupConfig("BLEUart", inst, ui);
        }else {
            hideGroupConfig("BLEUart", inst, ui);
        }
        /*if (inst.SimpleMode1M){
            showGroupConfig("BLESimpleMode1M", inst, ui);
            hideGroupConfig("BleChLim1M", inst, ui);
        }else {
            hideGroupConfig("BLESimpleMode1M", inst, ui);
            showGroupConfig("BleChLim1M", inst, ui);
        }*/
        /*if (inst.PHY_type == '2'){
            showGroupConfig("BLESimpleMode2M", inst, ui);
            showGroupConfig("BleChLim2M", inst, ui);
        } else {
            hideGroupConfig("BLESimpleMode2M", inst, ui);
            hideGroupConfig("BleChLim2M", inst, ui);
        }*/
      /* if (inst.SimpleMode2M){
            showGroupConfig("BLESimpleMode2M", inst, ui);
            hideGroupConfig("BleChLim2M", inst, ui);
        }else {
            hideGroupConfig("BLESimpleMode2M", inst, ui);
            showGroupConfig("BleChLim2M", inst, ui);
        }*/
    }else{
        hideGroupConfig("BLE_Features", inst, ui);
        hideGroupConfig("Profiles_Configurations", inst, ui);
        hideGroupConfig("General_Configuration", inst, ui);
        hideGroupConfig("Bond_Manager", inst, ui);
        hideGroupConfig("Advanced", inst, ui);
        hideGroupConfig("ICall", inst, ui);
        hideGroupConfig("Peripheral", inst, ui);
        hideGroupConfig("Connection_Update_Request_Params", inst, ui);
        hideGroupConfig("Broadcaster", inst, ui);
        hideGroupConfig("BLEUart", inst, ui);
        hideGroupConfig("Limits", inst, ui);
        //hideGroupConfig("BLESimpleMode1M", inst, ui);
        //hideGroupConfig("BLESimpleMode2M", inst, ui);
        hideGroupConfig("BleChLim1M", inst, ui);
        hideGroupConfig("BleChLim2M", inst, ui);
        hideOption("Default_Tx_Power");
    }
}

let config = [
    {
        name            : "EnableBle",
        displayName     : "Enable Ble",
        description     : "Enable BLE",
        default         : true,
        onChange: (inst, ui) => {
            updateUIConfigs(inst, ui);
        }
    },
    {
        name            : "BLEUartEnable",
        displayName     : "Enable Ble UART",
        default         : true,
        hidden          : true,
        onChange: (inst, ui) => {
            updateUIConfigs(inst, ui);
        }
    },
    {
        name : "BLE_Features",
        displayName : "BLE Features",
        config :[
            {
                name            : "BondManager",
                displayName     : "Bond Manager",
                hidden          : true,
                default         : true
            }, 
            {
                name            : "Extended_Advertising ",
                displayName     : "Extended Advertising",
                hidden          : true,
                default         : true
            },
            {
                name            : "Periodic_Advertising ",
                displayName     : "Periodic Advertising",
                hidden          : true,
                default         : true
            },
            {
                name            : "Disable_Pairing ",
                displayName     : "Disable Pairing",
                hidden          : true,
                default         : true
            },
            {
                name            : "GATT_Database_Off_Chip ",
                displayName     : "GATT Database Off Chip",
                hidden          : true,
                default         : true
            },
            {
                name            : "GATT No Client",
                displayName     : "GATT_No_Client",
                hidden          : true,
                default         : true
            },
            {
                name            : "L2CAP_Connection_Oriented_Channels",
                displayName     : "L2CAP Connection Oriented Channels",
                hidden          : true,
                default         : true
            },
            {
                name            : "Delaying_An_ATT_Read_Request",
                displayName     : "Delaying An ATT Read Request",
                hidden          : true,
                default         : true
            }
        ]
    },
    {
        name : "Radio",
        displayName : "BLE Radio Settings",
        config :[
            {
                name            : "Default_Tx_Power",
                displayName     : "Default Tx Power",
                displayFormat   : { radix: "hex"},
                default     : 0xA,
                options     :[
                        {name : 0x0     ,displayName : "0"},
                        {name : 0x5     ,displayName : "5"},
                        {name : 0xA     ,displayName : "10"},
                        {name : 0x14    ,displayName : "20"}
                    ]
            },
            {
                    name        : `PHY_type`,
                    displayName : `PHY Type`,
                    default     : `2`,
                    hidden          : true,
                    options     :[
                        {name : "2"     ,displayName : "2 Mbps"},
                        {name : "1"     ,displayName : "1 Mbps"}
                    ],
                    onChange    : updateUIConfigs
            },
            {
                name : "BLE_Radio_Settings",
                displayName : "BLE Radio Settings",
                config :[
                    {
                        name            : "Frequency_Band_24",
                        displayName     : "2.4 GHz Frequency Band",
                        hidden          : true,
                        range           : [2400, 2483],
                        default         : 2400
                    },
                ],
                collapsed : false
            }
        ],
        collapsed : false
    },
    {
        name : "Profiles_Configurations",
        displayName : "Profiles Configurations",
        config :[
            {
                name            : "Maximum_Number_Prepare_Writes",
                displayName     : "Maximum Number of Prepare Writes",
                range           : [0, 10],
                hidden          : true,
                default         : 0
            }
        ]
    },
    {
        name : "General_Configuration",
        displayName : "General Configuration",
        config :[
            {
                name            : "Device_Name",
                displayName     : "Device Name",
                hidden          : true,
                default         : ""
            },
            {
                name            : "Address_Mode",
                displayName     : "Address Mode",
                hidden          : true,
                default         : 0
            },
            {
                name            : "RPA_Read_Period",
                displayName     : "RPA Read Period",
                hidden          : true,
                description     : "ms",
                default         : 0
            },
            {
                name            : "Max_Number_Connections",
                displayName     : "Max Number of Connections",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Max_Number_PDU",
                displayName     : "Max Number of PDUs",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Max_Size_PDU",
                displayName     : "Max Size of PDU",
                hidden          : true,
                description     : "Bytes",
                default         : 0
            }
        ]
    },
    {
        name : "Bond_Manager",
        displayName : "Bond Manager",
        config :[
            {
                name            : "Maximum_Number_Supported_Bonds",
                displayName     : "Maximum Number of Supported Bonds",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Maximum_Number_Characteristic",
                displayName     : "Maximum Number of Characteristic",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Pairing_Mode",
                displayName     : "Pairing Mode",
                hidden          : true,
                default         : 0
            },
            {
                name            : "MITM_Protection",
                displayName     : "MITM Protection",
                hidden          : true,
                default         : 0
            },
            {
                name            : "IO_Capabilities",
                displayName     : "IO Capabilities",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Bonding",
                displayName     : "Bonding",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Secure Connection",
                displayName     : "Secure_Connection",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Authenticated_Pairing_Only",
                displayName     : "Authenticated Pairing Only",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Sync_Acceptlist_With_Bonded_Devices",
                displayName     : "Sync Acceptlist With Bonded Devices",
                hidden          : true,
                default         : 0
            },
            {
                name            : "ECC_Key_Regeneration_Policy",
                displayName     : "ECC Key Regeneration Policy",
                hidden          : true,
                default         : 0
            },
            {
                name            : "LTK_Size",
                displayName     : "Long Term Key (LTK) Size",
                hidden          : true,
                default         : 0
            },
            {
                name            : "LRU_Bond_Replacement",
                displayName     : "LRU Bond Replacement",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Key_Distribution_List_Pairing",
                displayName     : "Key Distribution List for Pairing",
                hidden          : true,
                default         : 0
            },
            {
                name            : "ECC_Debug_Keys",
                displayName     : "ECC Debug Keys",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Allow_Receiving_Debug_Keys",
                displayName     : "Allow Receiving Debug Keys",
                hidden          : true,
                default         : true
            },
            {
                name            : "Erase_Bond_In_Active_Connections",
                displayName     : "Erase Bond In Active Connections",
                hidden          : true,
                default         : true
            },
            {
                name            : "Same_IRK_action",
                displayName     : "Same IRK Action",
                hidden          : true,
                default         : true
            }

        ]
    },
    {
        name : "Advanced",
        displayName : "Advanced Settings",
        config :[
            {
                name            : "Disable_Display_Module",
                displayName     : "Disable The Display Module",
                hidden          : true,
                default         : false
            },
            {
                name            : "Hal Assert",
                displayName     : "Hal Assert",
                hidden          : true,
                default         : false
            },
            {
                name            : "Dont_Transmit_New_RPA",
                displayName     : "Don't Transmit New RPA",
                hidden          : true,
                default         : false
            },
            {
                name            : "Extended_Stack_Settings",
                displayName     : "Extended Stack Settings",
                hidden          : true,
                default         : false
            },
            {
                name            : "No_Osal_SNV",
                displayName     : "No Osal SNV",
                hidden          : true,
                default         : false
            },
            {
                name            : "Peer_Conn_Param_Update_Reject_Ind",
                displayName     : "Peer Conn Param Update Reject Ind",
                hidden          : true,
                default         : false
            }
        ]
    },
    {
        name : "ICall",
        displayName : "ICALL",
        config :[
            {
                name            : "Maximum_Number_Entities_That_Use_ICall",
                displayName     : "Maximum Number Of Entities That Use ICall",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Maximum_Number_Of_ICall_Enabled_Tasks",
                displayName     : "Maximum Number Of ICall Enabled Tasks",
                hidden          : true,
                default         : 0
            },
        ]
    },
    {
        name : "Peripheral",
        displayName : "Peripheral Configuration",
        config :[
            /*{
                name            : "Parameter_Updates_Request_Decision",
                displayName     : "Parameter Updates Request Decision",
                hidden          : true,
                default         : false
            },
            {
                name            : "Send_Parameter_Update_Request",
                displayName     : "Send Parameter Update Request",
                hidden          : true,
                default         : false
            },*/
            {
                name : "BLEUart",
                displayName : "Ble Uart Configuration",
                config :[
                    {
                        name            : "BleUartBaudrate",
                        displayName     : "Ble Uart Baudrate",
                        description     : "115200 in decimal, Ble Uart BaudRate",
                        //displayFormat   : { radix: "hex"},
                        //range           : [0x0, 0xFFFFFFFF],
                        hidden          : true,
                        default         : 0x1c200,
                        options     :[
                            {name : 0x1c200    ,displayName : "115200"},
                            {name : 0xe1000    ,displayName : "921600"}
                    ]
                    },
                    {
                        name            : "EnableUartFlowCtrl",
                        displayName     : "Enable Uart Flow Ctrl",
                        description     : "Enable/Disable Uart Flow Control",
                        hidden          : true,
                        default         : true
                    }
                ],
                collapsed: false
            }
        ],
        collapsed : true
    },
    {
        name : "Connection_Update_Request_Params",
        displayName : "Connection Update Request Params",
        config :[
            {
                name            : "Parameter_Update_Delay",
                displayName     : "Parameter Update Delay",
                description     : "in micro seconds",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Requested_Minimum_Connection_Interval",
                displayName     : "Requested Minimum Connection Interval",
                description     : "in micro seconds",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Requested_Maximum_Connection_Interval",
                displayName     : "Requested Maximum Connection Interval",
                description     : "in micro seconds",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Requested_Peripheral_Latency",
                displayName     : "Requested Peripheral Latency",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Requested_Connection_Timeout",
                displayName     : "Requested Connection Timeout",
                description     : "in micro seconds",
                hidden          : true,
                default         : 0
            }
        ]
    },
    {
        name : "Broadcaster",
        displayName : "Broadcaster Configuration",
        config :[
            {
                name            : "Number_Advertisement_Sets",
                displayName     : "Number of Advertisement Sets",
                readOnly        : true,
                hidden          : true,
                default         : 2
            },
            {
                name            : "Advertisement_Sets1",
                displayName     : "Advertisement Set 1",
                hidden          : true,
                default         : 0
            },
            {
                name            : "Advertisement_Sets2",
                displayName     : "Advertisement Set 2",
                hidden          : true,
                default         : 0
            }

        ]
    },
    {
        name : "Limits",
        displayName : "Limits Configuration",
        config :[
            /*{
                name            : "SimpleMode1M",
                displayName     : "Simple Mode 1M",
                default         : false,
                longDescription : "Open Simple Mode to configure Advertised channels and NonAdvertised channels only for BLE 1Mbps PHY Mode",
                //hidden          : true,
                onChange        : updateUIConfigs
            },
            {
                name            : "SimpleMode2M",
                displayName     : "Simple Mode 2M",
                default         : false,
                longDescription : "Open Simple Mode to configure Advertised channels and NonAdvertised channels only for BLE 2Mbps PHY Mode",
                //hidden          : true,
                onChange        : updateUIConfigs
            },
            {
                name : "BLESimpleMode1M",
                displayName : "BLE Channel Limit 1M Simple Mode",
                longDescription : "Configure Advertised Channels (37, 38, 39) and NonAdvertised Channels (1-36) Limits for BLE 1Mbps",
                config :[
                    {
                        name            : `AdvertisedChannels`,
                        displayName     : `Advertised Channels`,
                        hidden          : true,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF,
                        onChange: (inst, ui) => { 
                            inst.Channel37Lim1M = inst.AdvertisedChannels;    
                            inst.Channel38Lim1M = inst.AdvertisedChannels;    
                            inst.Channel39Lim1M = inst.AdvertisedChannels;    
                        }
                    },
                    {
                        name            : `NonAdvertisedChannels`,
                        displayName     : `Non Advertised Channels`,
                        hidden          : true,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF,
                        onChange: (inst, ui) => { 
                            inst.Channel1Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel2Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel3Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel4Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel5Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel6Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel7Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel8Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel9Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel10Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel11Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel12Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel13Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel14Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel15Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel16Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel17Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel18Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel19Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel20Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel21Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel22Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel23Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel24Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel25Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel26Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel27Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel28Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel29Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel30Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel31Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel32Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel33Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel34Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel35Lim1M = inst.NonAdvertisedChannels;    
                            inst.Channel36Lim1M = inst.NonAdvertisedChannels;    
                        }
                    }
                ],
                collapsed : false
            },
            {
                name : "BLESimpleMode2M",
                displayName : "BLE Channel Limit 2M Simple Mode",
                longDescription : "Configure Advertised Channels and NonAdvertised Channels for BLE 2Mbps",
                config :[
                    {
                        name            : `AdvertisedChannels2M`,
                        displayName     : `Advertised Channels (37, 38, 39)`,
                        hidden          : true,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF,
                        onChange: (inst, ui) => { 
                            inst.Channel37Lim2M = inst.AdvertisedChannels2M;    
                            inst.Channel38Lim2M = inst.AdvertisedChannels2M;    
                            inst.Channel39Lim2M = inst.AdvertisedChannels2M;    
                        }
                    },
                    {
                        name            : `NonAdvertisedChannels2M`,
                        displayName     : `Non Advertised Channels (1-36)`,
                        hidden          : true,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF,
                        onChange: (inst, ui) => { 
                            inst.Channel1Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel2Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel3Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel4Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel5Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel6Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel7Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel8Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel9Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel10Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel11Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel12Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel13Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel14Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel15Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel16Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel17Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel18Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel19Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel20Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel21Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel22Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel23Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel24Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel25Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel26Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel27Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel28Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel29Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel30Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel31Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel32Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel33Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel34Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel35Lim2M = inst.NonAdvertisedChannels2M;    
                            inst.Channel36Lim2M = inst.NonAdvertisedChannels2M;    
                        }
                    }
                ],
                collapsed : false
            },*/
            {
                name : "BleChLim1M",
                displayName : "BLE Channel Limit 1M",
                longDescription : "Configure Channels for BLE 1Mbps PHY Mode",
                config :[
                    {
                        name            : `Channel37Lim1M`,
                        displayName     : `Channel 37 Lim 1M (2402 MHz)`,
                        longDescription : `Advertised`,
                        description     : `Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel0Lim1M`,
                        displayName     : `Channel 0 Lim 1M (2404 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel1Lim1M`,
                        displayName     : `Channel 1 Lim 1M (2406 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel2Lim1M`,
                        displayName     : `Channel 2 Lim 1M (2408 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel3Lim1M`,
                        displayName     : `Channel 3 Lim 1M (2410 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel4Lim1M`,
                        displayName     : `Channel 4 Lim 1M (2412 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel5Lim1M`,
                        displayName     : `Channel 5 Lim 1M (2414 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel6Lim1M`,
                        displayName     : `Channel 6 Lim 1M (2416 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel7Lim1M`,
                        displayName     : `Channel 7 Lim 1M (2418 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel8Lim1M`,
                        displayName     : `Channel 8 Lim 1M (2420 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel9Lim1M`,
                        displayName     : `Channel 9 Lim 1M (2422 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel10Lim1M`,
                        displayName     : `Channel 10 Lim 1M (2424 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel38Lim1M`,
                        displayName     : `Channel 38 Lim 1M (2426 MHz)`,
                        longDescription : `Advertised`,
                        description     : `Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel11Lim1M`,
                        displayName     : `Channel 11 Lim 1M (2428 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel12Lim1M`,
                        displayName     : `Channel 12 Lim 1M (2430 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel13Lim1M`,
                        displayName     : `Channel 13 Lim 1M (2432 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel14Lim1M`,
                        displayName     : `Channel 14 Lim 1M  (2434 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel15Lim1M`,
                        displayName     : `Channel 15 Lim 1M  (2436 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel16Lim1M`,
                        displayName     : `Channel 16 Lim 1M (2438 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel17Lim1M`,
                        displayName     : `Channel 17 Lim 1M  (2440 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel18Lim1M`,
                        displayName     : `Channel 18 Lim 1M (2442 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel19Lim1M`,
                        displayName     : `Channel 19 Lim 1M (2444 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel20Lim1M`,
                        displayName     : `Channel 20 Lim 1M (2446 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel21Lim1M`,
                        displayName     : `Channel 21 Lim 1M (2448 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel22Lim1M`,
                        displayName     : `Channel 22 Lim 1M (2450 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel23Lim1M`,
                        displayName     : `Channel 23 Lim 1M (2452 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel24Lim1M`,
                        displayName     : `Channel 24 Lim 1M (2454 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel25Lim1M`,
                        displayName     : `Channel 25 Lim 1M (2456 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel26Lim1M`,
                        displayName     : `Channel 26 Lim 1M (2458 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel27Lim1M`,
                        displayName     : `Channel 27 Lim 1M (2460 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel28Lim1M`,
                        displayName     : `Channel 28 Lim 1M  (2462 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel29Lim1M`,
                        displayName     : `Channel 29 Lim 1M (2464 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel30Lim1M`,
                        displayName     : `Channel 30 Lim 1M (2466 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel31Lim1M`,
                        displayName     : `Channel 31 Lim 1M  (2468 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel32Lim1M`,
                        displayName     : `Channel 32 Lim 1M (2470 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel33Lim1M`,
                        displayName     : `Channel 33 Lim 1M (2472 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel34Lim1M`,
                        displayName     : `Channel 34 Lim 1M (2474 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel35Lim1M`,
                        displayName     : `Channel 35 Lim 1M (2476 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel36Lim1M`,
                        displayName     : `Channel 36 Lim 1M (2478 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel39Lim1M`,
                        displayName     : `Channel 39 Lim 1M (2480 MHz)`,
                        longDescription : `Advertised`,
                        description     : `Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    }
                ]
            },
            {
                name : "BleChLim2M",
                displayName : "BLE Channel Limit 2M",
                longDescription : "Configure Channels for BLE 2Mbps PHY Mode",
                config :[
                    {
                        name            : `Channel37Lim2M`,
                        displayName     : `Channel 37 Lim 2M (2402 MHz)`,
                        longDescription : `Advertised`,
                        description     : `Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel0Lim2M`,
                        displayName     : `Channel 0 Lim 2M (2404 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel1Lim2M`,
                        displayName     : `Channel 1 Lim 2M (2406 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel2Lim2M`,
                        displayName     : `Channel 2 Lim 2M (2408 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel3Lim2M`,
                        displayName     : `Channel 3 Lim 2M (2410 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel4Lim2M`,
                        displayName     : `Channel 4 Lim 2M (2412 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel5Lim2M`,
                        displayName     : `Channel 5 Lim 2M (2414 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel6Lim2M`,
                        displayName     : `Channel 6 Lim 2M (2416 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel7Lim2M`,
                        displayName     : `Channel 7 Lim 2M (2418 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel8Lim2M`,
                        displayName     : `Channel 8 Lim 2M (2420 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel9Lim2M`,
                        displayName     : `Channel 9 Lim 2M (2422 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel10Lim2M`,
                        displayName     : `Channel 10 Lim 2M (2424 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel38Lim2M`,
                        displayName     : `Channel 38 Lim 2M (2426 MHz)`,
                        longDescription : `Advertised`,
                        description     : `Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel11Lim2M`,
                        displayName     : `Channel 11 Lim 2M (2428 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel12Lim2M`,
                        displayName     : `Channel 12 Lim 2M (2430 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel13Lim2M`,
                        displayName     : `Channel 13 Lim 2M (2432 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel14Lim2M`,
                        displayName     : `Channel 14 Lim 2M  (2434 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel15Lim2M`,
                        displayName     : `Channel 15 Lim 2M  (2436 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel16Lim2M`,
                        displayName     : `Channel 16 Lim 2M (2438 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel17Lim2M`,
                        displayName     : `Channel 17 Lim 2M  (2440 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel18Lim2M`,
                        displayName     : `Channel 18 Lim 2M (2442 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel19Lim2M`,
                        displayName     : `Channel 19 Lim 2M (2444 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel20Lim2M`,
                        displayName     : `Channel 20 Lim 2M (2446 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel21Lim2M`,
                        displayName     : `Channel 21 Lim 2M (2448 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel22Lim2M`,
                        displayName     : `Channel 22 Lim 2M (2450 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel23Lim2M`,
                        displayName     : `Channel 23 Lim 2M (2452 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel24Lim2M`,
                        displayName     : `Channel 24 Lim 2M (2454 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel25Lim2M`,
                        displayName     : `Channel 25 Lim 2M (2456 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel26Lim2M`,
                        displayName     : `Channel 26 Lim 2M (2458 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel27Lim2M`,
                        displayName     : `Channel 27 Lim 2M (2460 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel28Lim2M`,
                        displayName     : `Channel 28 Lim 2M (2462 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel29Lim2M`,
                        displayName     : `Channel 29 Lim 2M (2464 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel30Lim2M`,
                        displayName     : `Channel 30 Lim 2M (2466 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel31Lim2M`,
                        displayName     : `Channel 31 Lim 2M (2468 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel32Lim2M`,
                        displayName     : `Channel 32 Lim 2M (2470 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel33Lim2M`,
                        displayName     : `Channel 33 Lim 2M (2472 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel34Lim2M`,
                        displayName     : `Channel 34 Lim 2M (2474 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel35Lim2M`,
                        displayName     : `Channel 35 Lim 2M (2476 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel36Lim2M`,
                        displayName     : `Channel 36 Lim 2M (2478 MHz)`,
                        longDescription : `Non Advertised`,
                        description     : `Non Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    },
                    {
                        name            : `Channel39Lim2M`,
                        displayName     : `Channel 39 Lim 2M (2480 MHz)`,
                        longDescription : `Advertised`,
                        description     : `Advertised`,
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0xFF
                    }
                ]
            }
       ],
       collapsed : false
    },
    {
        name : "PinMux",
        displayName : "BLE GPIO Ownership",
        config :[
            {
                name            : "BLE_RFC_GPI_1",
                displayName     : "BLE_RFC_GPI_1",
                hidden          : true,
                default         : false
            },
            {
                name            : "BLE_RFC_GPI_2",
                displayName     : "BLE_RFC_GPI_2",
                hidden          : true,
                default         : false
            },
            {
                name            : "BLE_RFC_GPI_3",
                displayName     : "BLE_RFC_GPI_3",
                hidden          : true,
                default         : false
            },
            {
                name            : "BLE_RFC_GPI_4",
                displayName     : "BLE_RFC_GPI_4",
                hidden          : true,
                default         : false
            },
            {
                name            : "BLE_RFC_GPI_5",
                displayName     : "BLE_RFC_GPI_5",
                hidden          : true,
                default         : false
            },
            {
                name            : "BLE_RFC_GPI_6",
                displayName     : "BLE_RFC_GPI_6",
                hidden          : true,
                default         : false
            },
            {
                name            : "BLE_RFC_GPI_7",
                displayName     : "BLE_RFC_GPI_7",
                hidden          : true,
                default         : false
            },
            {
                name            : "BLE_RFTRC",
                displayName     : "BLE_RFTRC",
                hidden          : true,
                default         : false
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

}

let base = {
    displayName   : "BLE",
    description   : "BLE Settings",
	moduleStatic: {
    config        : config,
    validate      : validate,
    //modules       : Common.autoForceModules(["/ti/rfstacks/antenna"]),
	}
};

exports = base;