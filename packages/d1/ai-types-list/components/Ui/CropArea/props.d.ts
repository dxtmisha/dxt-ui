// md5:2c4ce8bc6b0a35ced70fbf3d4d50e4da true
import { type CropAreaPropsBasic } from '@dxtmisha/constructor/CropArea';
export declare const propsValues: { palette: string[] };
type PropsToken = {
    readonly?: boolean;
    disabled?: boolean;
    disabledTop?: boolean;
    disabledRight?: boolean;
    disabledBottom?: boolean;
    disabledLeft?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming CropArea properties combining base props with token states. @keywords CropArea props tokens palette readonly disabled */
export type CropAreaProps = CropAreaPropsBasic & PropsToken;
/** Default property values for CropArea. @keywords CropArea defaults */
export declare const defaults: Record<never, never>;