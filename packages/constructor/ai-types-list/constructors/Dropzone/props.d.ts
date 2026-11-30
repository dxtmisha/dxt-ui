// md5:4374ebe8bb182d63377f842b8405edd9 true
import type { ConstrBind } from '@dxtmisha/functional';

type DropzonePropsToken = {
    disabled?: boolean;
    readonly?: boolean;
};

/** Base properties for Dropzone component @keywords dropzone, props */
export type DropzonePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = DescriptionProps & EnabledProps & IconPropsInclude<Icon> & LabelProps & ModelPropsFiles & SkeletonPropsInclude & TextDropzonePropsInclude & {
    /** Accepted file types */
    accept?: string;
    /** Allow selecting multiple files */
    multiple?: boolean;
    /** Additional attributes for the input element */
    inputAttrs?: ConstrBind<Partial<Omit<HTMLInputElement, 'style'>>>;
};

export type DropzoneProps = DropzonePropsBasic & DropzonePropsToken;

/** Default property values for Dropzone component @keywords dropzone, defaults */
export declare const defaultsDropzone: {};