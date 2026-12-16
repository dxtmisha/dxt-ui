// md5:5a19a55375df2a68d91fb6aaadebf8f7 true
/** Manages accumulated AI image attachments, supports compression, and converts them to Vercel AI SDK `FilePart[]` blocks. @keywords images, attachments, compression, FilePart */
export declare class AiImages extends AiFiles<AiImageItem> {
    /** Initializes the image manager bound to an `AiConfig` instance. @keywords constructor, AiConfig, init */
    constructor(config: AiConfig);
    /** Compresses all accumulated images in place using `resizeImage` and `AiConfig` compression settings. @keywords compress, resizeImage, batch */
    compress(): Promise<this>;
    /** Compresses a single `AiImageItem` within `maxSize` using optional settings, falling back to the original item if unneeded or unsupported. @keywords compressItem, resize, maxSize, mime */
    compressItem(image: AiImageItem, options?: AiImageCompressOptions): Promise<AiImageItem>;
}