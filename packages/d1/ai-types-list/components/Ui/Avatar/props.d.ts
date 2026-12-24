// md5:06625671700bf7da2330ef2cbcfad2da true
import { type AvatarPropsBasic } from '@dxtmicha/constructor/Avatar';

/** Available avatar property values for size and palette. @keywords avatar props values size palette */
export declare const propsValues: {
    size: string[];
    palette: string[];
};

type PropsToken = {
    focus?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    primary?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};

/** Incoming avatar properties including image, badge, and token options. @keywords avatar props type */
export type AvatarProps = AvatarPropsBasic<ImageProps, BadgeProps> & PropsToken;

/** Default avatar property values. @keywords avatar defaults */
export declare const defaults: Record<never, never>;