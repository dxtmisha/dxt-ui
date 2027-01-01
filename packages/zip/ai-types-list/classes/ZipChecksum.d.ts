// md5:127d1021b726f69d3acf58d86878df66 true
/**
 * Computes IEEE 802.3 CRC-32 checksums for binary payloads using a lazily initialized 256-entry lookup table.
 * @keywords crc32, checksum, zip, ieee8023, binary, validation, hash
 */
export declare class ZipChecksum {
  /**
   * Computes the unsigned 32-bit IEEE 802.3 CRC-32 checksum of a byte sequence.
   * @keywords compute, crc32, checksum, Uint8Array, hash, verify
   */
  compute(data: Uint8Array): number;
}