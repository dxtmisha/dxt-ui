// md5:92b8cde7f020a938bcfb28e49746b716 true
/** ZIP compression level: 0 = store, 1..9 = DEFLATE. @keywords zip compression level deflate store */
export type ZipCompressionLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
/** Configuration options for ZIP archive creation. @keywords zip options config archive create */
export interface ZipOptions {
    /** Compression level 0 (store) to 9 (max). @keywords compression level deflate */
    level?: ZipCompressionLevel;
    /** Entry modification timestamp. @keywords timestamp modified date time */
    modifiedAt?: Date | number | string;
    /** Optional ZIP archive comment. @keywords comment archive metadata */
    comment?: string;
}
/** Supported input data formats for files added to a ZIP archive. @keywords zip input data format string binary */
export type ZipFileData = string | Uint8Array | ArrayBuffer | ArrayBufferView;
/** Map of file paths to raw binary payloads for ZIP encoding. @keywords file map paths binary payload */
export type ZipFilesMap = Record<string, Uint8Array>;
/** MS-DOS encoded date and time fields stored in ZIP headers. @keywords msdos date time header timestamp */
export interface ZipArchiveTimestamp {
    /** 16-bit MS-DOS encoded time. @keywords time msdos */
    time: number;
    /** 16-bit MS-DOS encoded date. @keywords date msdos */
    date: number;
}
/** Prepared archive entry metadata and payload ready for binary serialization. @keywords entry metadata payload encoded serialization */
export interface ZipEncodedEntry {
    /** UTF-8 encoded file path bytes. @keywords name path bytes utf8 */
    nameBytes: Uint8Array;
    /** ZIP compression method (0 = STORE, 8 = DEFLATE). @keywords compression method store deflate */
    compressionMethod: number;
    /** IEEE 802.3 CRC-32 checksum of uncompressed data. @keywords crc32 checksum ieee checksum */
    checksum: number;
    /** Payload bytes written into the archive. @keywords payload data compressed bytes */
    compressedData: Uint8Array;
    /** Uncompressed payload length in bytes. @keywords uncompressed size length */
    uncompressedSize: number;
    /** Byte offset of the local file header. @keywords local header offset position */
    localHeaderOffset: number;
}
/** Precomputed fixed Huffman lookup tables for RFC 1951 raw DEFLATE encoding. @keywords huffman tables deflate rfc1951 encoding */
export interface ZipDeflateTables {
    /** Bit-reversed fixed Huffman codes for literals and lengths (0..287). @keywords literal codes huffman bit reversed */
    literalCodes: Uint16Array;
    /** Bit lengths for fixed Huffman literal and length codes (0..287). @keywords literal bit lengths huffman */
    literalBitLengths: Uint8Array;
    /** Bit-reversed 5-bit fixed Huffman codes for distances (0..29). @keywords distance codes huffman bit reversed */
    distanceCodes: Uint8Array;
}