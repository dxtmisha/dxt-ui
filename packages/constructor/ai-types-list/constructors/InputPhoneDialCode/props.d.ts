// md5:fa5f9e29cd4ac4459ca5a797963668ec true
import type { ListSelectedList } from '@dxtmisha/functional';

type InputPhoneDialCodePropsToken = {};

/** Basic properties for the InputPhoneDialCode component. @keywords phone, dial code, input, props */
export type InputPhoneDialCodePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, MenuCountry extends MenuCountryPropsBasic = MenuCountryPropsBasic> = EnabledProps & ButtonPropsInclude<Button> & MenuCountryPropsInclude<MenuCountry> & ModelPropsSelected<ListSelectedList> & {
  /** Selected country code. */
  value?: string;
  /** Display type for the selected country label. */
  labelType?: 'name' | 'code' | 'none';
  /** Icon for the down arrow indicator. */
  iconArrowDown?: IconValue<Icon>;
};

/** InputPhoneDialCode component properties. @keywords phone, dial code, props */
export type InputPhoneDialCodeProps = InputPhoneDialCodePropsBasic & InputPhoneDialCodePropsToken;

/** Default property values for the InputPhoneDialCode component. @keywords defaults, phone, dial code */
export declare const defaultsInputPhoneDialCode: {
  disableFocusReturn: boolean;
  highlightLengthStart: number;
  showSearch: boolean;
  filterMode: boolean;
};