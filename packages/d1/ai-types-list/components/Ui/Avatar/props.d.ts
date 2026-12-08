// md5:e6a142ad3f3fd6152e94b54951f22815 true
import { type AvatarPropsBasic } from '@dxtmisha/constructor/Avatar';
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
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** Avatar component properties. @keywords avatar, props */
export type AvatarProps = AvatarPropsBasic<ImageProps, BadgeProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;