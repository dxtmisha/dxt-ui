// md5:b968c996b64dacd06dd2bd0c2b30ea56 true
import { type SnackbarItemPropsBasic } from '@dxtmisha/constructor/SnackbarItem';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    success?: boolean;
    error?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
export type SnackbarItemProps = SnackbarItemPropsBasic<IconProps, ButtonProps, ActionsProps> & PropsToken;
/** Default property values. @keywords snackbar, defaults */
export declare const defaults: Record<never, never>;