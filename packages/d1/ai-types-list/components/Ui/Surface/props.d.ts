// md5:a9acd300f44012b7071a5febb0359709 true
import { type SurfacePropsBasic } from '@dxtmisha/constructor/Surface';
export declare const propsValues: {
    elevation: string[];
    palette: string[];
};
type PropsToken = {
    primary?: boolean;
    secondary?: boolean;
    blur?: boolean;
    elevation?: 'sm' | 'md' | 'lg';
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** Surface component incoming properties @keywords surface, props, elevation, palette */
export type SurfaceProps = SurfacePropsBasic & PropsToken;
/** Default surface property values @keywords surface, defaults */
export declare const defaults: Record<never, never>;