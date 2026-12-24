// md5:3a3db535445bce63144eff2753e6c975 true
import type { ListSelectedList } from '@dxtmisha/functional';
type InputPhoneDialCodePropsToken = {};
/** Basic properties of the InputPhoneDialCode component. @keywords input phone dial code props basic */
export type InputPhoneDialCodePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, MenuCountry extends MenuCountryPropsBasic = MenuCountryPropsBasic> = EnabledProps & ButtonPropsInclude<Button> & MenuCountryPropsInclude<MenuCountry> & ModelPropsSelected<ListSelectedList> & {
    /** Selected country code. @keywords value country code */
    value?: string;
    /** Selected country code for v-model:selected. @keywords selected country code */
    selected?: ListSelectedList;
    /** Display type for selected country label: phone code, name, or none. @keywords label type display */
    labelType?: 'name' | 'code' | 'none';
    /** Icon for the down arrow. @keywords icon arrow down */
    iconArrowDown?: IconValue<Icon>;
};
export type InputPhoneDialCodeProps = InputPhoneDialCodePropsBasic & InputPhoneDialCodePropsToken;
/** Default value for property. @keywords defaults input phone dial code */
export declare const defaultsInputPhoneDialCode: InputPhoneDialCodeProps;