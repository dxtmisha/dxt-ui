// md5:871b32fc48ce362f0afce52f9cfed679 true
import { type PanelPropsBasic } from '@dxtmira/constructor/Panel';
/** Available property values for the panel, including padding options. @keywords panel props values padding */
export declare const propsValues: {
    padding: string[];
};
type PropsToken = {
    divider?: boolean;
    padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none';
    paddingByIndent?: boolean;
};
/** Panel properties combined with the base contract: divider, padding, and paddingByIndent. @keywords panel properties props divider padding indent */
export type PanelProps = PanelPropsBasic & PropsToken;
/** Default values for all panel properties. @keywords panel defaults props */
export declare const defaults: Record<never, never>;
export {};