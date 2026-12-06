// md5:2d4ffc369aaa69ab30f0f25aaf0baeb3 true
import type { ListSelectedList } from '@dxtmisha/functional';

type InputPhoneDialCodePropsToken = {};

/** Basic properties for the InputPhoneDialCode component. @keywords input phone dial code props */
export type InputPhoneDialCodePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, MenuCountry extends MenuCountryPropsBasic = MenuCountryPropsBasic> = EnabledProps & ButtonPropsInclude<Button> & MenuCountryPropsInclude<MenuCountry> & ModelPropsSelected<ListSelectedList> & {
  /** Selected country code. */
  value?: string;
  /** Display type for the selected country label. */
  labelType?: 'name' | 'code' | 'none';
  /** Down arrow icon. */
  iconArrowDown?: IconValue<Icon>;
};

export type InputPhoneDialCodeProps = InputPhoneDialCodePropsBasic & InputPhoneDialCodePropsToken;

/** Default values for InputPhoneDialCode. @keywords defaults, phone dial code */
export declare const defaultsInputPhoneDialCode: InputPhoneDialCodeProps;