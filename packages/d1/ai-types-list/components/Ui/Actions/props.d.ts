// md5:46ef7badc0febc820911be11073a3132 true
import { type ActionsPropsBasic } from '@dxtmisha/constructor/Actions';
/** Predefined option lists for the align, flexible, and padding properties. @keywords actions props values options align flexible padding */
export declare const propsValues: {
    align: string[];
    flexible: string[];
    padding: string[];
};
type PropsToken = {
    align?: 'none' | 'center' | 'left' | 'right' | 'block' | 'auto';
    flexible?: 'adaptiveSm' | 'adaptiveMd' | 'adaptiveLg' | 'adaptiveXl' | 'adaptive2xl' | 'containerSm' | 'containerMd' | 'containerLg' | 'containerXl' | 'container2xl';
    wrap?: boolean;
    paddingByIndent?: boolean;
    padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none';
};
/** Incoming properties of the Actions component: base actions props combined with align, flexible, wrap, and padding tokens. @keywords actions props properties type align flexible wrap padding indent */
export type ActionsProps = ActionsPropsBasic<ButtonProps> & PropsToken;
/** Default property values of the Actions component. @keywords actions defaults values properties */
export declare const defaults: Record<never, never>;