// md5:a2fd89fa40dd8dfdb878834e41b3346e true
import { type ChartBulletSimplePropsBasic } from '@dxtmisha/constructor/ChartBulletSimple';
export declare const propsValues: {
    size: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
type PropsToken = {
    size?: 'sm' | 'md' | 'lg';
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for the bullet simple chart component. @keywords ChartBulletSimple props properties incoming */
export type ChartBulletSimpleProps = ChartBulletSimplePropsBasic & PropsToken;
/** Default property values for the bullet simple chart component. @keywords ChartBulletSimple defaults values */
export declare const defaults: Record<never, never>;