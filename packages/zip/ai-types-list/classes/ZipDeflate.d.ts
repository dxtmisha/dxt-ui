// md5:574d523ebbbd377ea19b599aab91dbaa true
/**
 * Synchronous RFC 1951 raw DEFLATE compressor using LZ77 hash chains, optional lazy matching, and fixed Huffman coding.
 * @keywords deflate compression compressor RFC1951 LZ77 Huffman hash chain raw stream
 */
export declare class ZipDeflate {
    /**
     * Compresses raw bytes into an RFC 1951 raw DEFLATE stream; returns undefined if compression is disabled (level 0) or output does not shrink the payload.
     * @keywords compress deflate encode raw bytes level output shrink
     */
    compress(input: Uint8Array, level?: ZipCompressionLevel): Uint8Array | undefined;
}