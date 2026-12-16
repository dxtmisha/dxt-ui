// md5:9c99b650f9d2433c0ff7da7e2f209371 true
import type { FilePart } from 'ai';
/** Converts `AiFileItem` entries into Vercel AI SDK `FilePart[]` blocks. @keywords file, image, FilePart, ai-sdk, conversion */
export declare function toAiFileParts(items: readonly AiFileItem[]): FilePart[];