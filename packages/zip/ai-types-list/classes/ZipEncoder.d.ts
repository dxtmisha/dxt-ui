// md5:b15f3bc17a9f7e64db972d31b09e9002 true
/** Synchronous ZIP archive encoder orchestrating CRC-32 checksums, RFC 1951 raw DEFLATE compression, and PKZIP binary serialization with automatic STORE fallback when compression does not reduce size. @keywords zip archive encoder deflate store crc32 pkzip */
export declare class ZipEncoder {
    /** Creates a ZIP encoder with optional default options and pluggable checksum, deflate, and writer components. @keywords constructor zip encoder options checksum deflate writer */
    constructor(options?: ZipOptions, checksum?: ZipChecksum, deflate?: ZipDeflate, writer?: ZipWriter);
    /** Returns current encoder options. @keywords get options zip settings */
    getOptions(): ZipOptions;
    /** Updates default encoder options and returns current instance. @keywords set options zip settings chainable */
    setOptions(options: ZipOptions): this;
    /** Encodes a map of file paths and binary payloads into a standard ZIP archive buffer. @keywords encode zip archive files buffer uint8array */
    encode(files: ZipFilesMap, options?: ZipOptions): Uint8Array;
}