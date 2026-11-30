// md5:991e59d44562c4a3d1cb45475460d758 true
import type { NumberOrString } from '@dxtmisha/functional';
export type BlockPropsToken = {};
/** Base properties for Block component @keywords block, props */
export type BlockPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = HeaderPropsInclude<Icon, Header> & DescriptionProps & AreaPropsInclude & {
    /** Secondary header or headline text @keywords headline, subtitle */
    headline?: NumberOrString;
    /** HTML container tag @keywords html, tag, container */
    tag?: string;
};
export type BlockProps = BlockPropsBasic & BlockPropsToken;
/** Default values for Block component properties @keywords defaults, block */
export declare const defaultsBlock: BlockProps;