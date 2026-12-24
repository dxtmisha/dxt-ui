// md5:330d45e2e06ee1c4db708a4eecfbbf77 true
import { type InputFileItemPropsBasic } from '@dxtmisha/constructor/InputFileItem';
/** Allowed values for appearance, status, and palette properties. @keywords props values enum appearance status palette */
export declare const propsValues: {
    appearance: string[];
    status: string[];
    palette: string[];
};
type PropsToken = {
    focus?: boolean;
    selected?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    appearance?: 'list' | 'compact' | 'tile';
    status?: 'uploading' | 'uploaded' | 'error' | 'idle';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for input file item. @keywords input-file-item props */
export type InputFileItemProps = InputFileItemPropsBasic<ButtonProps, ImageProps, ProgressProps, ImageCropProps> & PropsToken;
/** Default values for input file item properties. @keywords defaults */
export declare const defaults: Record<never, never>;