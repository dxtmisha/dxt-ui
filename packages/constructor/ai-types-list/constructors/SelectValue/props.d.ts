// md5:ea581812b102acb98cc16f774d0912bc true
import type { ConstrBind, ListList } from '@dxtmisha/functional';
type SelectValuePropsToken = {};
/** Base select value properties. @keywords select value props */
export type SelectValuePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Chip extends ChipPropsBasic = ChipPropsBasic> = EnabledProps & ChipPropsInclude<Chip> & {
    /** Placeholder text. @keywords placeholder text */
    placeholder?: string;
    /** Selected value(s). @keywords value selected */
    value?: ListList;
    /** Enables multiple selection. @keywords multiple selection */
    multiple?: boolean;
    /** Shows the icon. @keywords icon show */
    iconShow?: boolean;
    /** Additional icon attributes. @keywords icon attrs */
    iconAttrs?: ConstrBind<Icon>;
    /** Cancel icon. @keywords cancel icon */
    iconCancel?: IconValue<Icon>;
};
/** Incoming properties. @keywords props select value */
export type SelectValueProps = SelectValuePropsBasic & SelectValuePropsToken;
/** Default property values. @keywords defaults */
export declare const defaultsSelectValue: {};