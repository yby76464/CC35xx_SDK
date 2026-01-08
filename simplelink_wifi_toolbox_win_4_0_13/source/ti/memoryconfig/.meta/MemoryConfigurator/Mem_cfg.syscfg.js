/*
 * Copyright (c) 2025, Texas Instruments Incorporated - http://www.ti.com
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
 *  ======== Mem_cfg.syscfg.js ========
 */

"use strict";
let Common = system.getScript("/ti/common/Common.js");

let logError = Common.logError;
let logWarning = Common.logWarning;
let logInfo = Common.logInfo;
let showGroupConfig = system.utils.showGroupConfig;
let hideGroupConfig = system.utils.hideGroupConfig;

/* 
Changing these constants may affect the flash image layout.
Please ensure to validate the changes across Tool Box Flash Images Builder.
*/
const VENDOR_APP_MAX_SIZE_DEFAULT_4_OTA = 1084;
const VENDOR_APP_MAX_SIZE_DEFAULT_4_NO_OTA = 3044;
const VENDOR_APP_MAX_SIZE_DEFAULT_8 = 2688;
const VENDOR_APP_MAX_SIZE_DEFAULT_16 = 6784;
const VENDOR_APP_MAX_SIZE_DEFAULT_32 = 8192;

const NVS_DATA_MAX_SIZE_DEFAULT_4 = 128;
const NVS_DATA_MAX_SIZE_DEFAULT_8 = 1020;//1024;
const NVS_DATA_MAX_SIZE_DEFAULT_16 = 1020;//1024;
const NVS_DATA_MAX_SIZE_DEFAULT_32 = 1020;//13616;

const KEY_STORAGE_MAX_SIZE_DEFAULT_32 = 40;//1024;
const KEY_STORAGE_MAX_SIZE_DEFAULT = 40;

const VENDOR_SPECIFIC_MIN_SIZE_DEFAULT = 0;
const VENDOR_SPECIFIC_MAX_SIZE_4_OTA = 1148;
const VENDOR_SPECIFIC_MAX_SIZE_4_NO_OTA = 2532;
const VENDOR_SPECIFIC_MAX_SIZE_8 = 4352;
const VENDOR_SPECIFIC_MAX_SIZE_16 = 12544;
const VENDOR_SPECIFIC_MAX_SIZE_32 = 13576;

const PSRAM_DATA_DEFAULT_2 = 4096;
const PSRAM_DATA_DEFAULT_8 = 8192;

const FLASH_SECTOR_SIZE_DEFAULT = 4096;
const FLASH_PAGE_SIZE_DEFAULT = 256;
const TB_PSRAM_SIZE_DEFAULT = 0x001e7000;
const BOOT_SECTOR_SIZE_DEFAULT = 8; //in KB
//default TI Bootloader Size
const TI_BTL2_SLOT1_SIZE_DEFAULT = 400; //in KB
const WSOC_CODE_SLOT1_SIZE_DEFAULT = 450; //in KB
//default Toolbox Flash Size for 4MB no OTA
const TB_FLASH_SIZE_4MB_NO_OTA = 0x2fc7f0; //0x142FC7EF - 0x14000000 + 1 ;
const VENDOR_IMAGE_SLOT_1_REGION_SIZE_4MB_NO_OTA = 0x002FB000; //0x142FC7EF - 0x14000000 + 1 ;

const GPE_BL2_CONFIGURATION_SIZE = 0; //for future use
const BLANK_SECTOR_VENDOR = 4076;
const GPE_MANIFEST_INTEGRITY = 16;
const GPE_MANIFEST = 32;
const MAGIC = 4;
const NON_SECURE_IMG = 0;
const BLANK_CONTAINER_PAD = 4068;
const GPE_TLV_ZONE = 0;
const GPE_TRAILER = 0;

const CACHEABLE_CODE = 8192; //in KB 

const MIN_VENDOR_APP_SIZE = 512; //in KB
let BOOT_SECTOR_UPDATED = false;

const TI_BL2_GPE_SIZE_DEFAULT = Math.ceil((TI_BTL2_SLOT1_SIZE_DEFAULT * 1024 + GPE_MANIFEST + GPE_BL2_CONFIGURATION_SIZE + FLASH_SECTOR_SIZE_DEFAULT) / (FLASH_SECTOR_SIZE_DEFAULT)) * FLASH_SECTOR_SIZE_DEFAULT;
const WSOC_GPE_SIZE_DEFAULT = Math.ceil((WSOC_CODE_SLOT1_SIZE_DEFAULT * 1024 + GPE_MANIFEST + GPE_BL2_CONFIGURATION_SIZE + FLASH_SECTOR_SIZE_DEFAULT) / (FLASH_SECTOR_SIZE_DEFAULT)) * FLASH_SECTOR_SIZE_DEFAULT;

function align2SectorSize(sectorSize, value_in_bytes) {
  return Math.ceil(value_in_bytes / sectorSize) * sectorSize;
}

function getMaxVendorSpecificSize(inst) {
  switch (inst.flash_device_size) {
    case 4:
      if (inst.ota) {
        return VENDOR_SPECIFIC_MAX_SIZE_4_OTA;
      } else {
        return VENDOR_SPECIFIC_MAX_SIZE_4_NO_OTA;
      }
    case 8:
      return VENDOR_SPECIFIC_MAX_SIZE_8;
    case 16:
      return VENDOR_SPECIFIC_MAX_SIZE_16;
    case 32:
      return VENDOR_SPECIFIC_MAX_SIZE_32;
  }
}

function calculatePSNVSSizeBytes(inst) {
  return align2SectorSize(inst.flash_sector_size, inst.nvs_data_max_size_kb * 1024);
}

function calculatePSKeyStorageSizeBytes(inst) {
  return align2SectorSize(inst.flash_sector_size, inst.key_storage_data_max_size_kb * 1024);
}

function calculatePSVendorSpecificSizeBytes(inst) {
  return align2SectorSize(inst.flash_sector_size, inst.vendor_specific_max_size_kb * 1024);
}

function calculatePSGPESizeBytes(inst) {
  const ps_nvs_size = calculatePSNVSSizeBytes(inst);
  const ps_key_storage_size = calculatePSKeyStorageSizeBytes(inst);
  const ps_vendor_specific_size = calculatePSVendorSpecificSizeBytes(inst);

  if (inst.nvs_data_max_size_kb + inst.key_storage_data_max_size_kb + inst.vendor_specific_max_size_kb > 0) {
    return inst.flash_sector_size + ps_nvs_size + ps_key_storage_size + ps_vendor_specific_size;
  } else {
    return 0;
  }
}


function calculateVendorAppSlotSize(inst, boot_region_size_bytes, protected_storage_gpe_size) {
  const baseCalc = inst.flash_device_size * 1024 * 1024 - boot_region_size_bytes - protected_storage_gpe_size;
  const ota_divisor = inst.ota ? 2 : 1;

  // Fixed Math.floor - it takes only one argument
  const result = Math.floor((baseCalc / ota_divisor - 2 * inst.flash_sector_size) / inst.flash_sector_size) * inst.flash_sector_size / 1024;

  return Math.min(result, CACHEABLE_CODE);
}

function calculateVendorImgSlotSizeBytes(vendorAppSlotSize, flashSectorSize) {
  return vendorAppSlotSize > 0 ? (vendorAppSlotSize * 1024 + 2 * flashSectorSize) : 0;
}

function updatePSGPESizeBytes(inst) {

  const ps_nvs_size_bytes = calculatePSNVSSizeBytes(inst);
  const ps_key_storage_size_bytes = calculatePSKeyStorageSizeBytes(inst);
  const ps_vendor_specific_size_bytes = calculatePSVendorSpecificSizeBytes(inst);

  // Always assign these values
  inst.ps_nvs_size_bytes = ps_nvs_size_bytes;
  inst.ps_key_storage_size_bytes = ps_key_storage_size_bytes;
  inst.ps_vendor_specific_size_bytes = ps_vendor_specific_size_bytes;
}

function calculateMaxVendorAppSize(inst, ui) {
  // Step 1: Calculate boot region (B29-B35)
  const boot_region_size_bytes = calculateBootRegionSizeBytes(inst);

  // Step 2: Calculate PS/GPE sizes (B36)
  updatePSGPESizeBytes(inst);
  const protected_storage_gpe_size = calculatePSGPESizeBytes(inst);

  // Step 3: Calculate vendor app sizes
  const vendor_app_slot_size = calculateVendorAppSlotSize(inst, boot_region_size_bytes, protected_storage_gpe_size);

  // Always assign, even if unchanged
  inst.vendor_app_slot1_size = vendor_app_slot_size;
  inst.vendor_app_slot2_size = vendor_app_slot_size;

  // Step 4: Calculate vendor image slot sizes
  inst.vendor_img_slot1_size_bytes = calculateVendorImgSlotSizeBytes(inst.vendor_app_slot1_size, inst.flash_sector_size);
  inst.vendor_img_slot2_size_bytes = inst.ota ? calculateVendorImgSlotSizeBytes(inst.vendor_app_slot2_size, inst.flash_sector_size) : 0;

  // Step 5: Trigger boot sector update (need to change state to force update)
  inst.update_boot_sector = false;
  BOOT_SECTOR_UPDATED = true;
  inst.update_boot_sector = true;
}

function updateBootRegionSizeBytes(inst) {
  let calcGPESize = (slot_size, sector_size) => {
    if (slot_size > 0) {
      return (Math.ceil((slot_size + GPE_MANIFEST + GPE_BL2_CONFIGURATION_SIZE + sector_size) / (sector_size)) * sector_size);
    } else {
      return 0;
    }
  };
  /*B29 is boot sector size*/
  /*B30*/
  /*calc for bl2 primary GPE */
  inst.bl2_primary_gpe_size_bytes = calcGPESize(inst.ti_btl2_slot1_size_kb * 1024, inst.flash_sector_size);
  /*B31*/
  /*calc for bl2 secondary GPE */
  inst.bl2_secondary_gpe_size_bytes = inst.ota ? calcGPESize(inst.ti_btl2_slot2_size_kb * 1024, inst.flash_sector_size) : 0;
  /*B32*/
  /*calc for wsoc primary GPE */
  inst.wsoc_primary_gpe_size_bytes = calcGPESize(inst.wsoc_code_slot1_size_kb * 1024, inst.flash_sector_size);
  /*B33*/
  /*calc for wsoc secondary GPE */
  inst.wsoc_secondary_gpe_size_bytes = inst.ota ? calcGPESize(inst.wsoc_code_slot2_size_kb * 1024, inst.flash_sector_size) : 0;
  /*B34*/
  /*calc for wsoc BL2 primary GPE */
  /*0*/
  /*B35*/
  /*calc for wsoc BL2 secondary GPE */
  /*0*/

}

function calculateBootRegionSizeBytes(inst) {

  return inst.boot_sector_size_bytes +
    inst.bl2_primary_gpe_size_bytes +
    inst.bl2_secondary_gpe_size_bytes +
    inst.wsoc_primary_gpe_size_bytes +
    inst.wsoc_secondary_gpe_size_bytes +
    inst.wsoc_bl2_primary_gpe_size_bytes + /*0*/
    inst.wsoc_bl2_secondary_gpe_size_bytes /*0*/
}

function calculateTBFlashSize(inst, ui) {
  return (BLANK_SECTOR_VENDOR +
    GPE_MANIFEST_INTEGRITY +
    GPE_MANIFEST +
    NON_SECURE_IMG +
    (inst.vendor_app_slot1_size * 1024) +
    BLANK_CONTAINER_PAD +
    GPE_TLV_ZONE +
    GPE_TRAILER);
}

function updateGUIByDeviceSize(inst, ui) {

  switch (inst.flash_device_size) {
    case 4:
      inst.vendor_app_slot1_size = inst.ota
        ? VENDOR_APP_MAX_SIZE_DEFAULT_4_OTA
        : VENDOR_APP_MAX_SIZE_DEFAULT_4_NO_OTA;
      inst.vendor_app_slot2_size = inst.ota
        ? VENDOR_APP_MAX_SIZE_DEFAULT_4_OTA
        : 0;
      inst.nvs_data_max_size_kb = NVS_DATA_MAX_SIZE_DEFAULT_4;
      inst.key_storage_data_max_size_kb = KEY_STORAGE_MAX_SIZE_DEFAULT;
      inst.vendor_specific_max_size_kb = VENDOR_SPECIFIC_MIN_SIZE_DEFAULT;
      break;
    case 8:
      inst.vendor_app_slot1_size = VENDOR_APP_MAX_SIZE_DEFAULT_8;
      inst.vendor_app_slot2_size = VENDOR_APP_MAX_SIZE_DEFAULT_8;
      inst.nvs_data_max_size_kb = NVS_DATA_MAX_SIZE_DEFAULT_8;
      inst.key_storage_data_max_size_kb = KEY_STORAGE_MAX_SIZE_DEFAULT;
      inst.vendor_specific_max_size_kb = VENDOR_SPECIFIC_MIN_SIZE_DEFAULT;
      break;
    case 16:
      inst.vendor_app_slot1_size = VENDOR_APP_MAX_SIZE_DEFAULT_16;
      inst.vendor_app_slot2_size = VENDOR_APP_MAX_SIZE_DEFAULT_16;
      inst.nvs_data_max_size_kb = NVS_DATA_MAX_SIZE_DEFAULT_16;
      inst.key_storage_data_max_size_kb = KEY_STORAGE_MAX_SIZE_DEFAULT;
      inst.vendor_specific_max_size_kb = VENDOR_SPECIFIC_MIN_SIZE_DEFAULT;
      break;
    case 32:
      inst.vendor_app_slot1_size = VENDOR_APP_MAX_SIZE_DEFAULT_32;
      inst.vendor_app_slot2_size = VENDOR_APP_MAX_SIZE_DEFAULT_32;
      inst.nvs_data_max_size_kb = NVS_DATA_MAX_SIZE_DEFAULT_32;
      inst.key_storage_data_max_size_kb = KEY_STORAGE_MAX_SIZE_DEFAULT_32;
      inst.vendor_specific_max_size_kb = VENDOR_SPECIFIC_MAX_SIZE_32;
      break;
  }

  inst.ti_btl2_slot2_size_kb = inst.ota ? inst.ti_btl2_slot1_size_kb : 0;
  inst.wsoc_code_slot2_size_kb = inst.ota ? inst.wsoc_code_slot1_size_kb : 0;
  /*calculate toolbox flash size for linker*/
  inst.toolbox_flash_size = calculateTBFlashSize(inst, ui);
  /*calculate vendor image slot1 size for ti flash map*/
  inst.vendor_img_slot1_size_bytes = inst.vendor_app_slot1_size > 0 ? (inst.vendor_app_slot1_size * 1024 + 2 * inst.flash_sector_size) : 0;
  /*calculate vendor image slot2 size for ti flash map*/
  inst.vendor_img_slot2_size_bytes = inst.vendor_app_slot2_size > 0 ? (inst.vendor_app_slot2_size * 1024 + 2 * inst.flash_sector_size) : 0;
  /*update Protected Storage app size for ti flash map*/
  updatePSGPESizeBytes(inst);
  /*update boot region size for ti flash map*/
  updateBootRegionSizeBytes(inst);
  BOOT_SECTOR_UPDATED = false;
}

function updateFlashPartNumber(inst, ui) {
  switch (inst.flash_device_type) {
    case "IS25WJ032F":
    case "W25Q32JW":
    case "GD25LF32E":
    case "PY25Q32LB":
    case "MX25U3235F_EXPERIMENTAL":
      inst.flash_device_size = 4;
      break;
    case "IS25WJ064F":
    case "W25Q64JW":
    case "GD25LF64E":
    case "PY25Q64LB":
    case "MX25U6435F_EXPERIMENTAL":
      inst.flash_device_size = 8;
      break;
    case "PY25Q128LA":
    case "IS25WJ128F_EXPERIMENTAL":
      inst.flash_device_size = 16;
      break;
    case "PY25Q256LC":
      inst.flash_device_size = 32;
      break;
    default:
      inst.flash_device_size = 4;
      break;
  }

  if (inst.flash_device_size == 4) {
    inst.ota = false;
    ui.ota.readOnly = false;
  } else {
    // For devices larger than 4MB, OTA is always enabled and cannot be changed by the user.
    inst.ota = true;
    ui.ota.readOnly = true;
  }

  updateGUIByDeviceSize(inst, ui);
}

function updatePsramSize(inst, ui) {
  if (
    inst.psram_type == "EXTERNAL_PSRAM_AP_8M" ||
    inst.psram_type == "STACKED_PSRAM_AP_8M"
  ) {
    inst.psram_size = 8;
    inst.psram_data = PSRAM_DATA_DEFAULT_8;
  } else if (inst.psram_type == "EXTERNAL_PSRAM_AP_2M") {
    inst.psram_size = 2;
    inst.psram_data = PSRAM_DATA_DEFAULT_2;
  } else {
    inst.psram_size = 0;
    inst.psram_data = 0;
  }
}

/*!
 * Mem_cfg request configurables.
 */
let config = [
  {
    displayName: "Settings",
    config: [
      {
        name: "flash_device_size",
        displayName: "Flash Device Size",
        default: 4,
        readOnly: true,
        hidden: true,
      },
      {
        name: "flash_device_type",
        displayName: "Flash Type",
        default: "IS25WJ032F",
        hidden: false,
        readOnly: false,
        options: [
          { name: "IS25WJ032F", displayName: "IS25WJ032F" },
          { name: "IS25WJ064F", displayName: "IS25WJ064F" },
          { name: "IS25WJ128F_EXPERIMENTAL", displayName: "IS25WJ128F_EXPERIMENTAL" },
          { name: "W25Q32JW", displayName: "W25Q32JW" },
          { name: "W25Q64JW", displayName: "W25Q64JW" },
          { name: "GD25LF32E", displayName: "GD25LF32E" },
          { name: "GD25LF64E", displayName: "GD25LF64E" },
          { name: "MX25U3235F_EXPERIMENTAL", displayName: "MX25U3235F_EXPERIMENTAL" },
          { name: "MX25U6435F_EXPERIMENTAL", displayName: "MX25U6435F_EXPERIMENTAL" },
          { name: "PY25Q32LB", displayName: "PY25Q32LB" },
          { name: "PY25Q64LB", displayName: "PY25Q64LB" },
          { name: "PY25Q128LA", displayName: "PY25Q128LA" },
          { name: "PY25Q256LC", displayName: "PY25Q256LC" },
        ],
        onChange: updateFlashPartNumber,
      },
      {
        name: `flash_page_size`,
        displayName: `Flash Page Size (Bytes)`,
        longDescription: `Note: setting restrictions:
                Ext.Memory device hierarchy  
                  •    page = 4* bytes resolution  
                  •    sector =  n* page size 
                  •    Blocks = k* sector size
                  •    Banks = m*  Blocks
                  •    Number of Banks-1/2/4/6/8 Banks
                  •    Device Size = p* Banks`,
        hidden: false,
        readOnly: true,
        default: FLASH_PAGE_SIZE_DEFAULT,
      },
      {
        name: `flash_sector_size`,
        displayName: `Flash Sector Size (Bytes)`,
        longDescription: `Note: setting restrictions:
                Ext.Memory device hierarchy  
                  •    page = 4* bytes resolution  
                  •    sector =  n* page size 
                  •    Blocks = k* sector size
                  •    Banks = m*  Blocks
                  •    Number of Banks-1/2/4/6/8 Banks
                  •    Device Size = p* Banks`,
        hidden: false,
        readOnly: true,
        default: FLASH_SECTOR_SIZE_DEFAULT,
      },
      {
        name: "psram_type",
        displayName: "PSRAM Type",
        default: "NO_PSRAM",
        hidden: false,
        readOnly: false,
        options: [
          { name: "NO_PSRAM", displayName: "No PSRAM" },
          {
            name: "EXTERNAL_PSRAM_AP_8M",
            displayName: "External 8MB AP Memory",
          },
          {
            name: "EXTERNAL_PSRAM_AP_2M",
            displayName: "External 2MB AP Memory",
          },
          { name: "STACKED_PSRAM_AP_8M", displayName: "Stacked 8MB AP Memory" },
        ],
        onChange: updatePsramSize,
      },
      {
        name: "psram_size",
        displayName: "PSRAM Size",
        default: 0,
        hidden: true,
      },
      {
        name: "toolbox_psram_size",
        displayName: "TB PSRAM Size (MB)",
        default: TB_PSRAM_SIZE_DEFAULT,
        hidden: true,
      },
    ],
    collapsed: false,
  },
  {
    displayName: "Max Images Sizes",
    config: [
      {
        name: `boot_sector_size_kb`,
        displayName: `Boot Sector Size (KB)`,
        readOnly: true,
        default: BOOT_SECTOR_SIZE_DEFAULT,
      },
      {
        name: `ti_btl2_slot1_size_kb`,
        displayName: `TI Bootloader Size (KB)`,
        readOnly: true,
        default: TI_BTL2_SLOT1_SIZE_DEFAULT
      },
      {
        name: `ti_btl2_slot2_size_kb`,
        displayName: `TI Bootloader Size (KB)`,
        hidden: true,
        default: 0,
      },
      {
        name: `wsoc_code_slot1_size_kb`,
        displayName: `TI Wireless Firmware Size (KB)`,
        readOnly: true,
        default: WSOC_CODE_SLOT1_SIZE_DEFAULT,
      },
      {
        name: `wsoc_code_slot2_size_kb`,
        displayName: `TI Wireless Firmware Size (KB)`,
        hidden: true,
        default: 0,
      },
      {
        name: `vendor_app_slot1_size`,
        displayName: `Vendor App Size (KB)`,
        readOnly: true,
        default: VENDOR_APP_MAX_SIZE_DEFAULT_4_NO_OTA,
      },
      {
        name: `vendor_app_slot2_size`,
        displayName: `Vendor App Size (KB)`,
        hidden: true,
        default: VENDOR_APP_MAX_SIZE_DEFAULT_4_OTA,
      },
      {
        displayName: "Protected Storage",
        description: `⚠ Warning: Modifying triggers system reprogramming`,
        longDescription: `⚠ Warning: Modifying these values causes Boot Sector,
        TI Primary BL Image and TI Primary WSOC Image reprogramming.`,
        config: [
          {
            name: `vendor_specific_max_size_kb`,
            displayName: `Vendor Specific Size (KB)`,
            description: `Note: Size must be multiple of 4KB`,
            range: [VENDOR_SPECIFIC_MIN_SIZE_DEFAULT, VENDOR_SPECIFIC_MAX_SIZE_32],
            readOnly: false,
            default: VENDOR_SPECIFIC_MIN_SIZE_DEFAULT,
            onChange: calculateMaxVendorAppSize
          },
          {
            name: `nvs_data_max_size_kb`,
            displayName: `NVS Data Size (KB)`,
            readOnly: false,
            range: [0, 1020],
            default: NVS_DATA_MAX_SIZE_DEFAULT_4,
            onChange: calculateMaxVendorAppSize
          },
          {
            name: `key_storage_data_max_size_kb`,
            displayName: `Key Storage Size (KB)`,
            description: `Note: Size must be multiple of 4KB`,
            readOnly: false,
            range: [0, 40],
            default: KEY_STORAGE_MAX_SIZE_DEFAULT,
            onChange: calculateMaxVendorAppSize

          }
        ],
        collapsed: false,
      },
      {
        name: `wsoc_bl2_cont_max_size`,
        displayName: `WSOC BL2 Container Size (KB)`,
        hidden: true,
        default: 0,
      },
      {
        name: `psram_data`,
        displayName: `PSRAM Data (KB)`,
        hidden: true,
        default: PSRAM_DATA_DEFAULT_2,
      },
    ],
    collapsed: false,
  },
  {
    displayName: "Chip Settings",
    description: `⚠ Warning: Secondary images require OTA enabled.`,
    longDescription: `⚠ Warning: Secondary images not used if OTA is disabled.`,
    config: [
      {
        name: `ota`,
        displayName: `OTA Enabled`,
        readOnly: false,
        default: false,
        onChange: updateGUIByDeviceSize,
      },
      {
        name: `primary_region`,
        displayName: `Primary Region`,
        readOnly: true,
        default: 0,
      },
      {
        name: `memory_mode`,
        displayName: `Memory Mode`,
        readOnly: true,
        default: 0,
      },
      {
        displayName: "Internal memory",
        config: [
          {
            name: `dtcm`,
            displayName: `DTCM`,
            readOnly: true,
            default: 64,
          },
          {
            name: `itcm`,
            displayName: `ITCM`,
            readOnly: true,
            default: 32,
          },
        ],
        collapsed: true,
      },
    ],
    collapsed: false,
  },
  {
    name: "Advanced",
    displayName: "Advanced",
    description: `These properties are for internal logic calculations and are not user configurable and always hidden.`,
    config: [
      {
        name: "toolbox_flash_size",
        displayName: "TB Flash Size (MB)",
        description: `Calculated Toolbox Flash Size for linker.`,
        default: TB_FLASH_SIZE_4MB_NO_OTA,
        displayFormat: { radix: "hex" },
        hidden: true,
      },
      {
        name: `boot_sector_size_bytes`,
        displayName: `Boot Sector Size in bytes for ti_flash_map`,
        hidden: true,
        default: BOOT_SECTOR_SIZE_DEFAULT * 1024,
      },
      {
        name: `bl2_primary_gpe_size_bytes`,
        displayName: `TI Bootloader Primary Size in bytes for ti_flash_map`,
        default: TI_BL2_GPE_SIZE_DEFAULT,
        hidden: true
      },
      {
        name: `bl2_secondary_gpe_size_bytes`,
        displayName: `TI Bootloader Secondary Size in bytes for ti_flash_map`,
        default: 0,
        hidden: true
      },
      {
        name: `wsoc_primary_gpe_size_bytes`,
        displayName: `WSOC Primary Size in bytes for ti_flash_map`,
        default: WSOC_GPE_SIZE_DEFAULT,
        hidden: true
      },
      {
        name: `wsoc_secondary_gpe_size_bytes`,
        displayName: `WSOC Secondary Size in bytes for ti_flash_map`,
        default: 0,
        hidden: true
      },
      {
        name: `wsoc_bl2_primary_gpe_size_bytes`,
        displayName: `WSOC BL2 Primary Size in bytes for ti_flash_map`,
        default: 0,
        hidden: true
      },
      {
        name: `wsoc_bl2_secondary_gpe_size_bytes`,
        displayName: `WSOC BL2 Secondary Size in bytes for ti_flash_map`,
        default: 0,
        hidden: true
      },
      {
        name: "vendor_img_slot1_size_bytes",
        displayName: "Vendor Image Slot1 Size",
        description: `Calculated vendor_image_slot_1_region_size for ti_flash_map.`,
        default: VENDOR_IMAGE_SLOT_1_REGION_SIZE_4MB_NO_OTA,
        displayFormat: { radix: "hex" },
        hidden: true,
      },
      {
        name: "vendor_img_slot2_size_bytes",
        displayName: "Vendor Image Slot2 Size",
        description: `Calculated vendor_image_slot_2_region_size for ti_flash_map.`,
        default: 0,
        displayFormat: { radix: "hex" },
        hidden: true,
      },
      {
        name: "ps_nvs_size_bytes",
        displayName: "PS NVS Size in bytes",
        description: `Calculated PS NVS Size for ti_flash_map.`,
        default: NVS_DATA_MAX_SIZE_DEFAULT_4 * 1024,
        displayFormat: { radix: "hex" },
        hidden: true,
      },
      {
        name: "ps_key_storage_size_bytes",
        displayName: "PS Key Storage Size in bytes",
        description: `Calculated PS Key Storage Size for ti_flash_map.`,
        default: KEY_STORAGE_MAX_SIZE_DEFAULT * 1024,
        displayFormat: { radix: "hex" },
        hidden: true,
      },
      {
        name: "ps_vendor_specific_size_bytes",
        displayName: "PS Vendor Specific Size in bytes",
        description: `Calculated PS Vendor Specific Size for ti_flash_map.`,
        default: VENDOR_SPECIFIC_MIN_SIZE_DEFAULT,
        displayFormat: { radix: "hex" },
        hidden: true,
      },
      {
        name: "update_boot_sector",
        displayName: "Update Action Request Boot Sector",
        description: `Update Action Request Boot Sector in ActionReq module.`,
        default: true,
        hidden: true
      },
    ]
  }
];

//let modifiedConfig = addReadOnlyToConfig(config, true);

/*!
 * Validate this module's configuration
 *
 * @param inst       - instance to be validated
 * @param validation - Issue reporting object
 *
 */
function validate(inst, validation) {

  if (inst.nvs_data_max_size_kb < 0) {
    let errMsg = "Value must be positive";
    logError(validation, inst, "nvs_data_max_size_kb", errMsg);
  }

  if (inst.vendor_app_slot1_size < MIN_VENDOR_APP_SIZE) {
    let errMsg = "Vendor App Image Size should be >= ".concat(
      MIN_VENDOR_APP_SIZE,
      " KB )"
    );
    logError(validation, inst, "vendor_app_slot1_size", errMsg);
  }
  if (inst.key_storage_data_max_size_kb <= KEY_STORAGE_MAX_SIZE_DEFAULT) {
    const ALIGNMENT = 4;
    if (inst.key_storage_data_max_size_kb % ALIGNMENT !== 0) {
      const suggestedValue = Math.ceil(inst.key_storage_data_max_size_kb / ALIGNMENT) * ALIGNMENT;
      logError(validation, inst, "key_storage_data_max_size_kb",
        `Key storage size must be a multiple of ${ALIGNMENT}KB. ` +
        `Please use ${suggestedValue} instead.`
      );
    }
  }

  let max_vendor_specific_size_kb = getMaxVendorSpecificSize(inst);
  if (inst.vendor_specific_max_size_kb > max_vendor_specific_size_kb) {
    logError(validation, inst, "vendor_specific_max_size_kb",
      `Must be in range ${VENDOR_SPECIFIC_MIN_SIZE_DEFAULT}-${max_vendor_specific_size_kb}KB. `
    );
  }
  
  if (inst.psram_type !== "NO_PSRAM") {
    logWarning(validation, inst, "psram_type", "Selecting this option means that a PSRAM is mandatory.")
  }
}


let base = {
  displayName: "Memory Map",
  alwaysShowLongDescription: true,
  longDescription: `The Memory Map Configurator module - allows configuration of memory
  parameters related to external flash and PSRAM devices. It calculates the sizes of various
  memory regions based on user inputs and device specifications.`,
  moduleStatic: {
    //config: modifiedConfig,
    config: config,
    validate: validate
  },
};

exports = base;
