#include <stdint.h>

/* WiFi Connectivity Slot 1 memory configuration */
uint32_t wifi_connectivity_physical_slot_1_address = 0x00082000;
uint32_t wifi_connectivity_logical_slot_1_address = 0xA0082000;
uint32_t wifi_connectivity_slot_1_region_size = 0x00098000;

/* WiFi Connectivity Slot 2 memory configuration */
uint32_t wifi_connectivity_physical_slot_2_address = 0x0011A000;
uint32_t wifi_connectivity_logical_slot_2_address = 0xA011A000;
uint32_t wifi_connectivity_slot_2_region_size = 0x00098000;

/* Vendor Image Slot 1 memory configuration */
uint32_t vendor_image_physical_slot_1_address = 0x002C0000;
uint32_t vendor_image_logical_slot_1_address = 0x10000000;
uint32_t vendor_image_slot_1_region_size = 0x002A0000;

/* Vendor Image Slot 2 memory configuration */
uint32_t vendor_image_physical_slot_2_address = 0x00560000;
uint32_t vendor_image_logical_slot_2_address = 0xA4000000;
uint32_t vendor_image_slot_2_region_size = 0x002A0000;

/* BL2 Slot 1 memory configuration */
uint32_t bl2_physical_slot_1_address = 0x00002000;
uint32_t bl2_logical_slot_1_address = 0xA0002000;
uint32_t bl2_slot_1_region_size = 0x00040000;

/* BL2 Slot 2 memory configuration */
uint32_t bl2_physical_slot_2_address = 0x00042000;
uint32_t bl2_logical_slot_2_address = 0xA0042000;
uint32_t bl2_slot_2_region_size = 0x00040000;

/* NVOCMP memory configuration */
uint32_t nvocmp_physical_slot_address = 0x001B5000;
uint32_t nvocmp_logical_slot_address = 0xA01B5000;
uint32_t nvocmp_region_size = 0x00100000;

/* Key Storage memory configuration */
uint32_t key_storage_physical_slot_address = 0x002B5000;
uint32_t key_storage_logical_slot_address = 0xA02B5000;
uint32_t key_storage_region_size = 0x0000A000;