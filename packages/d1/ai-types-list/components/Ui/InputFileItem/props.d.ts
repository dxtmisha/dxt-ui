// md5:73a2b45beb22cf0b3cf6a87a5985d818 true
import { type InputFileItemPropsBasic } from '@dxtmisha/constructor/InputFileItem';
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
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** Input file item incoming properties. @keywords input file item, props */
export type InputFileItemProps = InputFileItemPropsBasic<ButtonProps, ImageProps, ProgressProps, ImageCropProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;