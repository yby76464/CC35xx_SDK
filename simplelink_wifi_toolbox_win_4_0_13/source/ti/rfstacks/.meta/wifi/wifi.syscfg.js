/*
 * Copyright (c) 2022-2025, Texas Instruments Incorporated - http://www.ti.com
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
 *  ======== rfsettings.syscfg.js ========
 */


"use strict";
/* get Common /ti/drivers utility functions */
let Common   = system.getScript("/ti/common/Common.js");
let logError = Common.logError;
let showGroupConfig = system.utils.showGroupConfig;
let hideGroupConfig = system.utils.hideGroupConfig;

function updateUIConfigs(inst, ui)
{
    /* Helper function to hide/show option, if it exists */
    let setOption = (name, hide_value) => {
        if(name in ui)
        {
            ui[name].hidden = hide_value;
        }
    };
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
    if (inst.WakeUpEvent == 2)
        showOption("ListenInterval")
    else
        hideOption("ListenInterval")
}

let config = [
    {
        displayName : "Wi-Fi Features",
        config :[
            {
                name            : "Only24",
                displayName     : "2.4GHz only",
                hidden          : true,
                default         : true
            }
        ]
    },
    {
        displayName : "RF Settings",
        config :[
            {
                name            : "StaPowerSave",
                displayName     : "Sta Power Save",
                description     : "00: Enabled (behavior according to PowerSaveScheme), 01: Disable (always active)",
                default         : true
            },
            {
                name            : "PowerSaveScheme",
                displayName     : "Power Save Scheme",
                longDescription : "Power Save Scheme - 0 (PS_SCHEME_LEGACY), 1 (PS_SCHEME_UPSD_TRIGGER), 5 (PS_SCHEME_NOPSPOLL)",
                description     : "Power Save Scheme - 0 (PS_SCHEME_LEGACY), 1 (PS_SCHEME_UPSD_TRIGGER), 5 (PS_SCHEME_NOPSPOLL)",
                //displayFormat   : { radix: "hex"},
                //range           : [0, 5],
                default         : 5,
                options         :[
                        {name : 0     ,displayName : "PS_SCHEME_LEGACY (00)"},
                        {name : 1     ,displayName : "PS_SCHEME_UPSD_TRIGGER (01)"},
                        {name : 5     ,displayName : "PS_SCHEME_NOPSPOLL (05)"}
                    ]
            },
            {
                name            : "HE_Enable",
                displayName     : "HE Enable",
                description     : "Enable/Disable 802.11ax (HE) support",
                //displayFormat   : { radix: "hex"},
                //range           : [0, 1],
                default         : true
            },
            {
                name            : "ApMaxNumStations",
                displayName     : "AP Max Num Stations",
                description     : "(ApMaxNumStations can be either 4 decimal or 16 decimal ) -> 4 or 10 Hex",
                //displayFormat   : { radix: "hex"},
                //range           : [0x4, 0x10],
                default         : 4,
                options         :[
                        {name : 0x4     ,displayName : "04"},
                        {name : 0x5     ,displayName : "05"},
                        {name : 0x6     ,displayName : "06"},
                        {name : 0x7     ,displayName : "07"},
                        {name : 0x8     ,displayName : "08"},
                        {name : 0x9     ,displayName : "09"},
                        {name : 0xA     ,displayName : "10"},
                        {name : 0xB     ,displayName : "11"},
                        {name : 0xC     ,displayName : "12"},
                        {name : 0xD     ,displayName : "13"},
                        {name : 0xE     ,displayName : "14"},
                        {name : 0xF     ,displayName : "15"},
                        {name : 0x10     ,displayName : "16"}
                    ]
            },
            {
                name            : `MaxRxAmpduLen`,
                displayName     : `Max RX A-MPDU Len`,
                description     : "Sets the maximum A-MPDU size that the device can receive. 00: 8k bytes, 01: 16k bytes",
                default         : 0,
                options         :[
                        {name : 0     ,displayName : "8Kb"},
                        {name : 1     ,displayName : "16Kb"}
                    ]
            },
             {
                name            : "XTAL_SettlingTime",
                displayName     : "XTAL Settling Time",
                description     : "Units in us",
                displayFormat   : { radix: "hex"},
                range           : [0x1, 0xFFFF],
                default         : 0x6A5
            }
            
        ],
         collapsed: false,
    },
    {
        displayName : "Reg Domain",
        config :[
            {
                name            : `Reg_Domain`,
                displayName     : `Reg Domain`,
                default         : 0,
                options         :[
                        {name : 0     ,displayName : "World Wide"},
                        {name : 1     ,displayName : "FCC"},
                        {name : 2     ,displayName : "ETSI"}
                    ]
            },
            {
                name            : `TxPsatCompensation_2_4GHz`,
                displayName     : `Tx PSAT Compensation 2.4GHz`,
                default         : 0,
                options         :[
                        {name : 0     ,displayName : "0 dB"},
                        {name : 1     ,displayName : "0.5 dB"},
                        {name : 2     ,displayName : "1 dB"}
                    ]
            },
            {
                name            : `TxPsatCompensation_5GHz`,
                displayName     : `Tx PSAT Compensation 5GHz`,
                default         : 0,
                options         :[
                        {name : 0     ,displayName : "0 dB"},
                        {name : 1     ,displayName : "0.5 dB"},
                        {name : 2     ,displayName : "1 dB"}
                    ]
            },
        ],
         collapsed: false,
    },
    {
        displayName : "Wake Up",
        config :[
            {
                name            : "WakeUpEvent",
                displayName     : "Wake Up Event",
                description     : `Firmware wakeup conditions configuration`,
                displayFormat   : { radix: "hex"},
                default         : 1,
                options         :[
                        {name : 0     ,displayName : "0x0 (Beacon)"},
                        {name : 1     ,displayName : "0x1 (DTIM)"},
                        {name : 2     ,displayName : "0x2 (nDTIM)"}
                    ], 
                onChange         : updateUIConfigs
            },
            {
                name            : "ListenInterval",
                displayName     : "Listen Interval",
                description     : "Listen interval, when waking up for nDTIM (Only activated if WakeUpEvent is set to nDTIM), range 1-10",
                hidden          : true,
                range           : [1, 10],
                default         : 1
            }
        ],
        collapsed: false
    },
    {
        displayName : "Calibration",
        config :[
            {
                name            : `PeriodicCalibration`,
                displayName     : `Periodic Calibration`,
                description     : `Enable One Time calibration Only (Default is Periodic Calibration)`,
                default         : true
            }
        ],
        collapsed : false
    },
    {
        displayName : "Front End Settings",
        config :[
            {
                name            : `IsDiplexerPresent`,
                displayName     : `Diplexer Exists`,
                description     : `Is diplexer for combining 2.4GHz trace and 5/6GHz traces, exists on board`,
                default         : true
            }
        ],
        collapsed : false
    },
    {
        displayName : "Role Settings (TBD)",
        config :[
            {
                name            : `starting_role`,
                displayName     : `Starting Role`,
                hidden          : true,
                default         : 1
            },
            {
                name            : `country_code`,
                displayName     : `Country Code`,
                hidden          : true,
                default         : 1
            },
        ]
    },
    {
        displayName : "WPA Settings",
        config :[
            {
                name            : `MixedModeSupport`,
                displayName     : `WPA Mixed Mode`,
                description     : `Enables connection to AP's with WPA mixed mode configuration`,
                default         : true
            }
        ],
        collapsed : false
    },
    {
        displayName : "Debug Settings",
        config :[
            {
                name            : "DisableLogger",
                displayName     : "Disable Logger Prints",
                description     : "Disable Logger Prints (Except For FW Init Logs)",
                default         : true
            }
        ],
        collapsed : false
    },
    {
        displayName : "Clock",
        config :[
            {
                name            : "SlowClk_SampledCycles",
                displayName     : "Slow Clock Sampled Cycles",
                description     : `Number of cycles to sample the slow clock`,
                displayFormat   : { radix: "hex"},
                range           : [0x0, 0xFFFF],
                default         : 0x4
            },
            {
                name            : "SlowClockSource",
                displayName     : "Slow Clock Source",
                description     : `0 = Internal Slow Clock, 1 = External Slow Clock`,
                default     : 0x0,
                options     :[
                        {name : 0x0     ,displayName : "Internal"},
                        {name : 0x1     ,displayName : "External"}
                    ]
            },
            {
                name            : "InternalSlowClkDrift_WakeupEarlier",
                displayName     : "Internal Slow Clock Drift - Wakeup Earlier",
                description     : "Wakeup Earlier offset In Units of ppm, Default Value For Internal Slow Clock is 6300 (0x189C), External Slow Clock",
                displayFormat   : { radix: "hex"},
                range           : [0x0, 0xFFFF],
                default         : 0x189c
            },
            {
                name            : "InternalSlowClkDrift_OpenWindowLonger",
                displayName     : "Internal Slow Clock Drift - Open Window Longer",
                description     : "Beacon Open Window Offset As Result of Slow Clock Drift, For Internal Slow Clock Deafult is 17800ppm (0x4588)",
                displayFormat   : { radix: "hex"},
                range           : [0x0, 0xFFFF],
                default         : 0x4588
            },
            {
                name            : "ExtSlowClkDrift_WakeupEarlier",
                displayName     : "External Slow Clock Drift - Wakeup Earlier",
                description     : "Wakeup Earlier offset In Units of ppm, Default Value For Internal Slow Clock is 500 (0x1F4), External Slow Clock",
                displayFormat   : { radix: "hex"},
                range           : [0x0, 0xFFFF],
                default         : 0x1f4
            },
            {
                name            : "ExtSlowClkDrift_OpenWindowLonger",
                displayName     : "External Slow Clock Drift - Open Window Longer",
                description     : "Beacon Open Window Offset As Result of Slow Clock Drift, For Internal Slow Clock Deafult is 500ppm (0x1F4)",
                displayFormat   : { radix: "hex"},
                range           : [0x0, 0xFFFF],
                default         : 0x1f4
            }
        ],
        collapsed : true
    },
    {
        displayName : "Radio 2.4GHz",
        config :[
            {
                displayName : "Power Limit Per Channel",
                config :[
                    {
                        displayName : "Channel 1",
                        config :[
                            {
                                name            : "ch1_11b0",
                                displayName     : `0-11b`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB2`,
                                displayName     : `2-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB3`,
                                displayName     : `3-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB4`,
                                displayName     : `4-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB5`,
                                displayName     : `5-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB6`,
                                displayName     : `6-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB7`,
                                displayName     : `7-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB8`,
                                displayName     : `8-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB9`,
                                displayName     : `9-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB10`,
                                displayName     : `10-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch1_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            }
                        ]
                    },
                    {
                        displayName : "Channel 2",
                        
                        config :[
                            {
                                name            : "ch2_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch2_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 3",
                        
                        config :[
                            {
                                name            : "ch3_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch3_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 4",
                        
                        config :[
                            {
                                name            : "ch4_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB10`,
                                displayName     : `10-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch4_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 5",
                        config :[
                            {
                                name            : "ch5_11b0",
                                displayName     : `0-11b`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB2`,
                                displayName     : `2-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB3`,
                                displayName     : `3-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB4`,
                                displayName     : `4-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB5`,
                                displayName     : `5-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB6`,
                                displayName     : `6-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB7`,
                                displayName     : `7-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB8`,
                                displayName     : `8-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB9`,
                                displayName     : `9-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB10`,
                                displayName     : `10-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch5_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            }
                        ]
                    },
                    {
                        displayName : "Channel 6",
                        
                        config :[
                            {
                                name            : "ch6_11b0",
                                displayName     : `0-11b`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB2`,
                                displayName     : `2-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB3`,
                                displayName     : `3-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB4`,
                                displayName     : `4-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB5`,
                                displayName     : `5-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB6`,
                                displayName     : `6-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB7`,
                                displayName     : `7-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB8`,
                                displayName     : `8-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB9`,
                                displayName     : `9-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB10`,
                                displayName     : `10-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch6_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            }
                        ]
                    },
                    {
                        displayName : "Channel 7",
                        
                        config :[
                            {
                                name            : "ch7_11b0",
                                displayName     : `0-11b`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB2`,
                                displayName     : `2-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB3`,
                                displayName     : `3-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB4`,
                                displayName     : `4-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB5`,
                                displayName     : `5-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB6`,
                                displayName     : `6-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB7`,
                                displayName     : `7-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB8`,
                                displayName     : `8-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB9`,
                                displayName     : `9-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB10`,
                                displayName     : `10-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch7_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            }
                        ]
                    },
                    {
                        displayName : "Channel 8",
                        
                        config :[
                            {
                                name            : "ch8_11b0",
                                displayName     : `0-11b`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB2`,
                                displayName     : `2-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB3`,
                                displayName     : `3-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB4`,
                                displayName     : `4-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB5`,
                                displayName     : `5-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB6`,
                                displayName     : `6-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB7`,
                                displayName     : `7-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB8`,
                                displayName     : `8-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB9`,
                                displayName     : `9-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB10`,
                                displayName     : `10-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            },
                            {
                                name            : `ch8_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3F
                            }
                        ]
                    },
                    {
                        displayName : "Channel 9",
                        config :[
                            {
                                name            : "ch9_11b0",
                                displayName     : `0-11b`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB2`,
                                displayName     : `2-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB3`,
                                displayName     : `3-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB4`,
                                displayName     : `4-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB5`,
                                displayName     : `5-11ax-TB`,
                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch9_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 10",
                        
                        config :[
                            {
                                name            : "ch10_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch10_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 11",
                        
                        config :[
                            {
                                name            : "ch11_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch11_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 12",
                        
                        config :[
                            {
                                name            : "ch12_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch12_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 13",
                        
                        config :[
                            {
                                name            : "ch13_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch13_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 14",
                        
                        config :[
                            {
                                name            : "ch14_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch14_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    }
                ]
            },
            //{
                //displayName : "Board Loss for 2.4GHz Band",
                //config :[
            {
                name : "InsertionLoss_2_4GHz",
                displayName : 'Board Trace Loss for 2.4GHz Band',
                config :[
                    {
                        name            : `Trace_to_Ant_124`,
                        displayName     : `Trace to Ant-1`,
                        longDescription : ``,
                        
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0
                    },
                    {
                        name            : `Trace_to_Ant_224`,
                        displayName     : `Trace to Ant-2`,
                        longDescription : ``,
                        
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0
                    },
                ],
                collapsed : false
            },
            {
                name : "AntGain_2_4GHz",
                displayName : `Antenna Gain for 2.4GHz Band`,
                config :[
                    {
                        name            : `Ant_124`,
                        displayName     : `Ant-1`,
                        longDescription : ``,
                        
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0
                    },
                    {
                        name            : `Ant_224`,
                        displayName     : `Ant-2`,
                        longDescription : ``,
                        
                        displayFormat   : { radix: "hex"},
                        range           : [0, 0xFF],
                        default         : 0
                    },
                ],
                collapsed : false
            }//,
                //]
            //}
        ]
    },
    {
        displayName : "Radio 5GHz",
        config :[
            {
                displayName : "Power Limit Per Channel",
                config :[
                    {
                        displayName : "Channel 36",
                        config :[
                            {
                                name            : "ch36_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch36_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 40",
                        
                        config :[
                            {
                                name            : "ch40_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch40_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 44",
                        
                        config :[
                            {
                                name            : "ch44_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch44_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 48",
                        
                        config :[
                            {
                                name            : "ch48_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch48_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 52",
                        
                        config :[
                            {
                                name            : "ch52_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch52_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 56",
                        
                        config :[
                            {
                                name            : "ch56_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch56_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 60",
                        
                        config :[
                            {
                                name            : "ch60_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch60_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 64",
                        
                        config :[
                            {
                                name            : "ch64_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch64_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 100",
                        
                        config :[
                            {
                                name            : "ch100_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch100_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 104",
                        
                        config :[
                            {
                                name            : "ch104_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch104_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 108",
                        
                        config :[
                            {
                                name            : "ch108_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch108_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 112",
                        
                        config :[
                            {
                                name            : "ch112_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch112_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 116",
                        
                        config :[
                            {
                                name            : "ch116_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch116_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 120",
                        
                        config :[
                            {
                                name            : "ch120_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch120_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 124",
                        
                        config :[
                            {
                                name            : "ch124_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch124_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 128",
                        
                        config :[
                            {
                                name            : "ch128_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch128_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 132",
                        
                        config :[
                            {
                                name            : "ch132_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch132_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 136",
                        
                        config :[
                            {
                                name            : "ch136_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch136_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 140",
                        
                        config :[
                            {
                                name            : "ch140_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch140_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 144",
                        
                        config :[
                            {
                                name            : "ch144_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch144_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 149",
                        
                        config :[
                            {
                                name            : "ch149_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch149_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 153",
                        
                        config :[
                            {
                                name            : "ch153_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch153_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 157",
                        
                        config :[
                            {
                                name            : "ch157_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch157_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 161",
                        
                        config :[
                            {
                                name            : "ch161_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch161_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 165",
                        
                        config :[
                            {
                                name            : "ch165_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch165_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    },
                    {
                        displayName : "Channel 169",
                        
                        config :[
                            {
                                name            : "ch169_11b0",
                                displayName     : `0-11b`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11g_n_ac1`,
                                displayName     : `1-11g-n-ac`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB2`,
                                displayName     : `2-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB3`,
                                displayName     : `3-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB4`,
                                displayName     : `4-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB5`,
                                displayName     : `5-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB6`,
                                displayName     : `6-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB7`,
                                displayName     : `7-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB8`,
                                displayName     : `8-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB9`,
                                displayName     : `9-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB10`,
                                displayName     : `10-11ax-TB`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB_ER_upper11`,
                                displayName     : `11-11ax-TB/ER upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            },
                            {
                                name            : `ch169_11ax_TB_ER_full_su_ndp12`,
                                displayName     : `12-11ax-TB/ER full/SU/NDP upper`,

                                displayFormat   : { radix: "hex"},
                                range           : [0x0, 0x3F],
                                default         : 0x3f
                            }
                        ]
                    }

                ]
            },
            {
                displayName : "Board Loss for 5GHz Band",
                config :[
                    {
                        name : "InsertionLoss_5GHz",
                        displayName : 'Board Trace Loss for 5Hz Band',
                        config :[
                            {
                                name            : `Trace_to_Ant_15`,
                                displayName     : `Trace to Ant-1`,

                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                            {
                                name            : `Trace_to_Ant_25`,
                                displayName     : `Trace to Ant-2`,

                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                        ]
                    },
                    {
                        name : "AntGain_5GHz",
                        displayName : 'Antenna Gain for 5GHz Band',
                        config :[
                            {
                                name            : `Ant_15`,
                                displayName     : `Ant-1`,

                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                            {
                                name            : `Ant_25`,
                                displayName     : `Ant-2`,
                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                        ]
                    },
                ]
            }/*,
            {
                displayName : "Board Loss for 6GHz Band",
                config :[
                    {
                        name : "InsertionLoss_6GHz",
                        displayName : 'Board Trace Loss for 6Hz Band',
                        config :[
                            {
                                name            : `Trace_to_Ant_16`,
                                displayName     : `Trace to Ant-1`, 
                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                            {
                                name            : `Trace_to_Ant_26`,
                                displayName     : `Trace to Ant-2`,
                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                        ]
                    },
                    {
                        name : "AntGain_6GHz",
                        displayName : 'Antenna Gain for 6GHz Band',
                        config :[
                            {
                                name            : `Ant_16`,
                                displayName     : `Ant-1`,

                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                            {
                                name            : `Ant_26`,
                                displayName     : `Ant-2`,

                                displayFormat   : { radix: "hex"},
                                range           : [0, 0xFF],
                                default         : 0
                            },
                        ]
                    }
                ]
            }*/
        ]
    },
    {
        name : "WiFi_Antenna_Diversity_Settings",
        displayName : "Wi-Fi Antenna Diversity Settings",
        config :[
            {
                name            : `DefaultAntennaWiFi`,
                displayName     : `Default Antenna`,
                default         : 0,
                options         :[
                    {name : 0     ,displayName : `0`},
                    {name : 1     ,displayName : `1`}
                ]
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
        collapsed : true
    },
    {
        displayName : "PinMux",
        config :[
            {
                name            : `Wi-Fi_GPIO_0`,
                displayName     : `Wi-Fi_GPIO_0`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_1`,
                displayName     : `Wi-Fi_GPIO_1`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_2`,
                displayName     : `Wi-Fi_GPIO_2`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_3`,
                displayName     : `Wi-Fi_GPIO_3`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_4`,
                displayName     : `Wi-Fi_GPIO_4`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_5`,
                displayName     : `Wi-Fi_GPIO_5`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_6`,
                displayName     : `Wi-Fi_GPIO_6`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_7`,
                displayName     : `Wi-Fi_GPIO_7`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_8`,
                displayName     : `Wi-Fi_GPIO_8`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_9`,
                displayName     : `Wi-Fi_GPIO_9`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_10`,
                displayName     : `Wi-Fi_GPIO_10`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_11`,
                displayName     : `Wi-Fi_GPIO_11`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_12`,
                displayName     : `Wi-Fi_GPIO_12`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_13`,
                displayName     : `Wi-Fi_GPIO_13`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_14`,
                displayName     : `Wi-Fi_GPIO_14`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_15`,
                displayName     : `Wi-Fi_GPIO_15`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_16`,
                displayName     : `Wi-Fi_GPIO_16`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_17`,
                displayName     : `Wi-Fi_GPIO_17`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_18`,
                displayName     : `Wi-Fi_GPIO_18`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_19`,
                displayName     : `Wi-Fi_GPIO_19`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_20`,
                displayName     : `Wi-Fi_GPIO_20`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_21`,
                displayName     : `Wi-Fi_GPIO_21`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_22`,
                displayName     : `Wi-Fi_GPIO_22`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_23`,
                displayName     : `Wi-Fi_GPIO_23`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_24`,
                displayName     : `Wi-Fi_GPIO_24`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_25`,
                displayName     : `Wi-Fi_GPIO_25`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_26`,
                displayName     : `Wi-Fi_GPIO_26`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_27`,
                displayName     : `Wi-Fi_GPIO_27`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_28`,
                displayName     : `Wi-Fi_GPIO_28`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_29`,
                displayName     : `Wi-Fi_GPIO_29`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_30`,
                displayName     : `Wi-Fi_GPIO_30`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_31`,
                displayName     : `Wi-Fi_GPIO_31`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_32`,
                displayName     : `Wi-Fi_GPIO_32`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_33`,
                displayName     : `Wi-Fi_GPIO_33`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_34`,
                displayName     : `Wi-Fi_GPIO_34`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_35`,
                displayName     : `Wi-Fi_GPIO_35`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_36`,
                displayName     : `Wi-Fi_GPIO_36`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_37`,
                displayName     : `Wi-Fi_GPIO_37`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_38`,
                displayName     : `Wi-Fi_GPIO_38`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_39`,
                displayName     : `Wi-Fi_GPIO_39`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_40`,
                displayName     : `Wi-Fi_GPIO_40`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_41`,
                displayName     : `Wi-Fi_GPIO_41`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_42`,
                displayName     : `Wi-Fi_GPIO_42`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_43`,
                displayName     : `Wi-Fi_GPIO_43`,
                hidden          : true,
                default         : false
            },
            {
                name            : `Wi-Fi_GPIO_44`,
                displayName     : `Wi-Fi_GPIO_44`,
                hidden          : true,
                default         : false
            }
        ]
    },
        {
        displayName : "IO Mux Pull Value",
        config :[
            {
                name            : `SLOW_CLOCK_IN_pull_val`,
                displayName     : `SLOW_CLOCK_IN_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `SDIO_CLK_pull_val`,
                displayName     : `SDIO_CLK_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `SDIO_CMD_pull_val`,
                displayName     : `SDIO_CMD_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `SDIO_D0_pull_val`,
                displayName     : `SDIO_D0_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `SDIO_D1_pull_val`,
                displayName     : `SDIO_D1_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `SDIO_D2_pull_val`,
                displayName     : `SDIO_D2_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `SDIO_D3_pull_val`,
                displayName     : `SDIO_D3_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `HOST_IRQ_WL_pull_val`,
                displayName     : `HOST_IRQ_WL_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `UART1_TX_pull_val`,
                displayName     : `UART1_TX_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `UART1_RX_pull_val`,
                displayName     : `UART1_RX_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `UART1_CTS_pull_val`,
                displayName     : `UART1_CTS_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `UART1_RTS_pull_val`,
                displayName     : `UART1_RTS_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `COEX_PRIORITY_pull_val`,
                displayName     : `COEX_PRIORITY_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `COEX_REQ_pull_val`,
                displayName     : `COEX_REQ_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `COEX_GRANT_pull_val`,
                displayName     : `COEX_GRANT_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `HOST_IRQ_BLE_pull_val`,
                displayName     : `HOST_IRQ_BLE_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `FAST_CLK_REQ_pull_val`,
                displayName     : `FAST_CLK_REQ_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            },
            {
                name            : `ANT_SEL_pull_val`,
                displayName     : `ANT_SEL_pull_val`,
                default         : 0xff,
                options         :[
                        {name : 0x1     ,displayName : "Pull up"},
                        {name : 0x2     ,displayName : "Pull down"},
                        {name : 0x3     ,displayName : "Pull disable"},
                        {name : 0xFF    ,displayName : "Default"}
                    ]
            }
            
        ],
        collapsed: true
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
    displayName   : "WI-FI",
	moduleStatic: {
    config        : config,
    validate      : validate,
    //modules       : autoForceModules(["antenna"]),
    //modules: Common.autoForceModules(["/ti/rfstacks/antenna"]),
	}
};

exports = base;