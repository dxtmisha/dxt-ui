// md5:3e6f424f5c859326d0ac8cb30109112d true
type SharePropsToken = {
    vertical?: boolean;
};
/** Properties for the Share component. @keywords share props basic url title networks icons delay */
export type SharePropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = ButtonPropsInclude<Button> & SkeletonPropsInclude & TextCopiedClipboardPropsInclude & TextCopyLinkPropsInclude & TextEmailPropsInclude & TextSharePropsInclude & {
    url?: string;
    title?: string;
    networks?: readonly ShareNetwork[];
    nativeHide?: boolean;
    copyHide?: boolean;
    iconShare?: IconValue;
    iconCopy?: IconValue;
    iconCopied?: IconValue;
    iconEmail?: IconValue;
    delayHide?: number;
};
export type ShareProps = SharePropsBasic & SharePropsToken;
/** Default values for Share properties. @keywords defaults share */
export declare const defaultsShare: {
    networks: readonly [
        "facebook",
        "x",
        "linkedin",
        "telegram",
        "whatsapp",
        "email"
    ];
    delayHide: number;
    iconShare: string;
    iconCopy: string;
    iconCopied: string;
    iconEmail: string;
};