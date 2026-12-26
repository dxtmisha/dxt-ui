// md5:11371e9439ddec79771ecd7ff9e372c8 true
import type { ConstrBind, ListList } from '@dxtmisha/functional';
type SelectValuePropsToken = {};
/** Basic properties for the SelectValue component. @keywords select value basic props */
export type SelectValuePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Chip extends ChipPropsBasic = ChipPropsBasic> = EnabledProps & ChipPropsInclude<Chip> & TextCancelPropsInclude & {
    /** Placeholder text. @keywords placeholder text input */
    placeholder?: string;
    /** Current selected value. @keywords value selected chip list */
    value?: ListList | ChipGroupList<Chip>;
    /** Whether multiple selection is enabled. @keywords multiple selection multi select */
    multiple?: boolean;
    /** Whether to show the icon. @keywords icon show display */
    iconShow?: boolean;
    /** Additional attributes for the icon. @keywords icon attributes props */
    iconAttrs?: ConstrBind<Icon>;
    /** Icon for the cancel action. @keywords icon cancel clear */
    iconCancel?: IconValue<Icon>;
};
export type SelectValueProps = SelectValuePropsBasic & SelectValuePropsToken;
/** Default values for SelectValue properties. @keywords select value defaults */
export declare const defaultsSelectValue: {};
export {};