// md5:cbf7cd4f2af4144fcddbe6556010ef25 true
import { type SnackbarItemPropsBasic } from '@dxtmisha/constructor/SnackbarItem';
/** Available property value options. @keywords snackbar item props values palette */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    success?: boolean;
    error?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Snackbar item incoming properties with palette and state tokens. @keywords snackbar item props palette success error */
export type SnackbarItemProps = SnackbarItemPropsBasic<IconProps, ButtonProps, ActionsProps> & PropsToken;
/** Default values for SnackbarItem properties. @keywords snackbar item defaults */
export declare const defaults: Record<never, never>;
export {};