// md5:2c9a4c1de4308b020724c62fb38670f5 true
/** Serializes prepared ZIP entries into a PKZIP binary buffer with headers, central directory, EOCD record, and MS-DOS timestamps. @keywords zip writer pkzip binary serialize archive */
export declare class ZipWriter {
    /** Returns total byte size of a central directory header for the given name length. @keywords central directory header size bytes */
    getCentralDirectoryHeaderSize(nameByteLength: number): number;
    /** Returns total byte size of the end of central directory record including comment bytes. @keywords eocd end of central directory size record */
    getEndOfCentralDirectorySize(commentByteLength: number): number;
    /** Returns total byte size of a local file header plus its name and payload. @keywords local file header record size */
    getLocalFileRecordSize(nameByteLength: number, payloadByteLength: number): number;
    /** Converts a Date, numeric timestamp, or date string into MS-DOS time and date bitfields. @keywords timestamp dos date time convert */
    getTimestamp(modifiedAt?: Date | number | string): ZipArchiveTimestamp;
    /** Assembles a complete PKZIP binary buffer from prepared entries, timestamp, and archive comment. @keywords write build assemble buffer pkzip archive */
    write(entries: readonly ZipEncodedEntry[], timestamp: ZipArchiveTimestamp, commentBytes?: Uint8Array): Uint8Array;
}