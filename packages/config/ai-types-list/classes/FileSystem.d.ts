// md5:7a6f8b84d7aab9ea3875901a74307f9c true
export type FileSystemPath = string | readonly string[];
export type FileSystemValue<T = unknown> = string | Record<string, T> | readonly T[] | Buffer;
/** Static filesystem utility for path normalization, recursive traversal, sync read/write, and metadata. @keywords filesystem, fs, io, path, read, write, directory, file, utility */
export declare class FileSystem {
/** Checks synchronously whether a file or directory exists at the path. @keywords filesystem, exists, check, path, sync */
static is(path: FileSystemPath): boolean;
/** Checks whether the path points to a directory. @keywords directory, isDir, check, path */
static isDir(path: FileSystemPath): boolean;
/** Determines whether the package is loaded as a module. @keywords module, check, package, esm */
static isModule(): boolean;
/** Joins path segments into one normalized path using the OS separator. @keywords join, path, normalize, separator, segments */
static joinPath(path: FileSystemPath): string;
/** Joins a directory path with a filename and optional extension (defaults to json). @keywords join, filename, extension, path */
static joinPathByName(path: FileSystemPath, name: string, extension?: string): string;
/** Returns the root path. @keywords root, path, base */
static getRoot(): string;
/** Builds a filename with an optional extension (defaults to json). @keywords filename, extension, name */
static getFileName(name: string, extension?: string): string;
/** Returns the directory path with the filename removed. @keywords directory, path, dirname */
static getPathDir(path: FileSystemPath): string;
/** Returns path segments for a file under a directory. @keywords file, path, segments, filename */
static getPathFile(path: FileSystemPath, name: string, extension?: string): string[];
/** Splits a path into an array of components. @keywords split, path, components, segments */
static splitForDir(path: FileSystemPath): string[];
/** Parses a path into an object with significant path elements. @keywords parse, path, parsed, extname, dirname, basename */
static parse(path: FileSystemPath): import('node:path').ParsedPath;
/** Returns the directory separator symbol. @keywords separator, sep, path */
static sep(): string;
/** Returns file stats or undefined. @keywords stat, metadata, file, info */
static stat(path: FileSystemPath): import('node:fs').Stats | undefined;
/** Returns the file's last modification time or undefined. @keywords time, mtime, modified, date, file */
static getTime(path: FileSystemPath): string | undefined;
/** Converts a path to use the current OS separator. @keywords separator, convert, path */
static toSep(path: FileSystemPath): string;
/** Converts a path into an absolute file URL for dynamic ESM imports. @keywords url, file-url, esm, import, path */
static toUrl(path: FileSystemPath): string;
/** Reads the names of entries in a directory. @keywords read, directory, list, dir */
static readDir(path: FileSystemPath): string[];
/** Reads directory entry names recursively. @keywords read, directory, recursive, list */
static readDirRecursive(path: FileSystemPath): string[];
/** Reads directory entries recursively including index paths. @keywords read, directory, recursive, index, list */
static readDirRecursiveWithIndex(path: FileSystemPath): string[];
/** Reads only directory names recursively. @keywords read, directory, recursive, dirs */
static readDirOnlyRecursive(path: FileSystemPath): string[];
/** Reads directories and files recursively, optionally including the root directory. @keywords read, directory, file, recursive, entries */
static readDirAndFileRecursive(path: FileSystemPath, fullPath?: FileSystemPath, isIndex?: boolean): string[];
/** Reads and parses a file as JSON or raw text. @keywords read, file, json, parse, content */
static readFile<R>(path: FileSystemPath): R | undefined;
/** Reads file content as a raw string without transformation. @keywords read, file, raw, string, content */
static readFileOnly(path: FileSystemPath): string | undefined;
/** Creates a directory synchronously. @keywords create, directory, mkdir, sync */
static createDir(path: FileSystemPath): void;
/** Writes a value to a file, creating directories and JSON-formatting objects by default. @keywords write, file, json, save, serialize */
static write<T extends FileSystemValue>(path: FileSystemPath, name: string, value: T, extension?: string): void;
/** Writes a value to an exact path, optionally transforming it before writing. @keywords write, file, path, save, transform */
static writeByPath<T extends FileSystemValue>(path: FileSystemPath, value: T, transform?: boolean): void;
/** Gzip-compresses a string or Buffer and writes the result to the path. @keywords gzip, compress, write, file, buffer */
static writeGzip(path: FileSystemPath, value: string | Buffer, level?: number): void;
/** Copies a file from the source path to the destination path. @keywords copy, file, source, destination */
static copy(path: FileSystemPath, pathsSrc: FileSystemPath): void;
/** Decompresses a gzip source file and writes the unpacked content to the destination path. @keywords gunzip, decompress, copy, file */
static copyGunzip(path: FileSystemPath, pathsSrc: FileSystemPath): void;
/** Removes a directory. @keywords remove, delete, directory, rm */
static removeDir(path: FileSystemPath): void;
/** Removes a file. @keywords remove, delete, file, rm */
static removeFile(path: FileSystemPath): void;
/** Renames or moves a file or directory. @keywords rename, move, file, directory */
static rename(path: FileSystemPath, newPath: FileSystemPath): void;
/** Changes file permissions. @keywords chmod, permissions, mode, file */
static chmod(path: FileSystemPath, mode?: string | number): void;
}