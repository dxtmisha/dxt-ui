// md5:0121167792cb30e44ea31029911578d8 true
/** ZIP archive builder and manager. @keywords zip archive create manage download */
export declare class Zip {
    /** Creates a ZIP archive instance with optional options. @keywords zip constructor archive options */
    constructor(name: string, options?: ZipOptions);
    /** Checks whether the archive contains at least one file. @keywords zip has files empty check */
    is(): boolean;
    /** Returns compiled ZIP archive bytes, or undefined when empty. @keywords zip buffer bytes get compile */
    get(): Uint8Array | undefined;
    /** Sets the archive name and returns the current instance. @keywords zip name set rename */
    setName(name: string): this;
    /** Sets ZIP options and returns the current instance. @keywords zip options configure set */
    setOptions(options: ZipOptions): this;
    /** Adds or replaces a file in the archive and returns the current instance. @keywords zip add file append */
    addFile(pathName: string, data?: ZipFileData): this;
    /** Removes a file from the archive by path name and returns the current instance. @keywords zip remove file delete */
    removeFile(pathName: string): this;
    /** Downloads the archive in the browser and returns the current instance. @keywords zip save download browser export */
    save(): this;
}