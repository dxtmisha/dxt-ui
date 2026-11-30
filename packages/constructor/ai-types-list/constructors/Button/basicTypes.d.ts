// md5:c60dc127424d1056e7b74ae13bd12a7c true
import type { ConstrBind } from '@dxtmisha/functional';
/** Components required for Button inclusion. @keywords button, include, components */
export type ButtonComponentInclude = {
    button?: object;
};
/** Properties for embedding a Button component with bound attributes. @keywords button, props, include, attributes */
export type ButtonPropsInclude<Button extends ButtonPropsBasic = ButtonPropsBasic> = {
    buttonAttrs?: ConstrBind<Button>;
};