// md5:221237d751608fe78d0f8e7d32938e2e true
import type { NumberOrString } from '@dxtmiha/functional';
type BlockPropsToken = {};
/** Base properties for Block component. @keywords block props base */
export type BlockPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = HeaderPropsInclude<Icon, Header> & DescriptionProps & AreaPropsInclude & {
    /** Secondary headline text. @keywords headline text */
    headline?: NumberOrString;
    /** HTML tag for the container. @keywords tag html */
    tag?: string;
};
/** Incoming Block component properties. @keywords block props */
export type BlockProps = BlockPropsBasic & BlockPropsToken;
/** Default values for Block properties. @keywords block defaults */
export declare const defaultsBlock: BlockProps;