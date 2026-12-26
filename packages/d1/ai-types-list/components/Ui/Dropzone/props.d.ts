// md5:e11a9d13fea6a7dc9569fc98f36510ae true
import { type DropzonePropsBasic } from '@dxtmisha/constructor/Dropzone';
/** Available property values. @keywords dropzone props values palette */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    blur?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Dropzone component properties. @keywords dropzone props palette disabled readonly blur */
export type DropzoneProps = DropzonePropsBasic<IconProps> & PropsToken;
/** Default property values. @keywords dropzone defaults */
export declare const defaults: Record<never, never>;