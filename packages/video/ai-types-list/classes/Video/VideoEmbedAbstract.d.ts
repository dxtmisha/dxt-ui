// md5:c8f5a71377147d221efa79f51e1c8019 true
/** Abstract base for video hosts without public JS control API; `isControl()` is always `false`; use `getEmbedCode()` or `mount(element)`. @keywords video embed abstract hosting iframe capabilities */
export declare abstract class VideoEmbedAbstract extends VideoAbstract {
    /** Returns embed-only capabilities (`control: false`). @keywords video capabilities embed control */
    getCapabilities(): VideoCapabilities;
}