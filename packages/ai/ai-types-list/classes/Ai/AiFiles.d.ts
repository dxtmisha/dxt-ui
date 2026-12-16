// md5:1c765e913a5738f0f3f05e96e47462a0 true
import type { FilePart } from 'ai';
/** Manages accumulated AI file attachments and converts them into Vercel AI SDK FilePart blocks. @keywords ai, files, attachments, FilePart, vercel */
export declare class AiFiles<TItem extends AiFileItem = AiFileItem> {
    /** Returns shallow copy of accumulated file list with cloned items. @keywords get, files, clone, list */
    get(): TItem[];
    /** Appends a file item to accumulated file list and returns this instance. @keywords add, append, file, attachment */
    add(file: TItem): this;
    /** Clears entire accumulated file list and returns this instance. @keywords reset, clear, files */
    reset(): this;
    /** Converts accumulated files into Vercel AI SDK FilePart blocks. @keywords toParts, FilePart, convert, vercel */
    toParts(): FilePart[];
}