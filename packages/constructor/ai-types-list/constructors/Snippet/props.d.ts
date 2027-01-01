// md5:64c9e5d46d892a6f0038c7060f7be5ca true
import type { NumberOrString } from '@dxtmisha/functional';

type SnippetPropsToken = {
    code?: boolean;
};

/** Basic properties of the Snippet component. @keywords snippet props basic */
export type SnippetPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = ButtonPropsInclude<Button> & SkeletonPropsInclude & TextCodeSamplePropsInclude & TextCopiedClipboardPropsInclude & TextCopyPropsInclude & {
    /** Text displayed and copied to the clipboard. @keywords snippet value text copy */
    value?: NumberOrString;
    /** Icon shown on the copy button after copying. @keywords snippet copy icon copied */
    iconCopied?: IconValue<Icon>;
    /** Copy button icon. @keywords snippet copy icon */
    iconCopy?: IconValue<Icon>;
    /** Delay in milliseconds before resetting the copied state. @keywords snippet delay hide copy */
    delayHide?: number;
};

export type SnippetProps = SnippetPropsBasic & SnippetPropsToken;

/** Default property values for the Snippet component. @keywords snippet defaults */
export declare const defaultsSnippet: {
    delayHide: number;
    iconCopied: string;
    iconCopy: string;
};