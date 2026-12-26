// md5:c8c4bdce35899d94be5e902af323e07d true
import { type SidebarPropsBasic } from '@dxtmisha/constructor/Sidebar';
/** Available option values for sidebar properties. @keywords sidebar propsValues options */
export declare const propsValues: {
    side: string[];
    adaptive: string[];
    container: string[];
};
/** Token property options for sidebar. @keywords sidebar token props */
type PropsToken = {
    side?: 'left' | 'right';
    adaptive?: 'staticAlways' | 'staticSm' | 'staticMd' | 'staticLg' | 'staticXl' | 'static2xl';
    container?: 'staticSm' | 'staticMd' | 'staticLg' | 'staticXl' | 'static2xl';
};
/** Incoming properties for the sidebar component. @keywords sidebar props */
export type SidebarProps = SidebarPropsBasic & PropsToken;
/** Default property values for sidebar. @keywords sidebar defaults */
export declare const defaults: Record<never, never>;