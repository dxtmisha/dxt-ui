// md5:e599693ce32ece68d51e7144894c5ea2 true
/** Writes text to the system clipboard via Clipboard API, with execCommand fallback. @keywords clipboard copy write text browser */
export declare function writeClipboardData(text: string): Promise<boolean>;