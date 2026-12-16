// md5:70d6dffd1cbe67733b41ffa48be84713 true
import type { TextPart } from 'ai';
/** Manages accumulated AI text contents and converts them into Vercel AI SDK `TextPart[]` blocks. @keywords ai, text, contents, TextPart, buffer */
export declare class AiContents {
    /** Returns a shallow copy of accumulated contents. @keywords get, contents, array */
    get(): string[];
    /** Appends a content string to accumulated contents. @keywords add, append, content */
    add(content: string): this;
    /** Clears all accumulated contents. @keywords reset, clear, contents */
    reset(): this;
    /** Converts accumulated contents into Vercel AI SDK `TextPart[]` blocks. @keywords toParts, TextPart, convert */
    toParts(): TextPart[];
}