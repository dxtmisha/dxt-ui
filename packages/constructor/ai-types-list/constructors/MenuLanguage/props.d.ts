// md5:beacaa518ae1836f3f704f6a5e8a0fc2 true
type MenuLanguagePropsToken = {};
export type MenuLanguagePropsBasic<Menu extends MenuPropsBasic = MenuPropsBasic> = MenuCountryPropsBasic<Menu>;
export type MenuLanguageProps = MenuLanguagePropsBasic & MenuLanguagePropsToken;
/** Default property values for MenuLanguage. @keywords menu, language, defaults */
export declare const defaultsMenuLanguage: {
  modelSelected: undefined;
  selected: undefined;
  isSelectedByValue: boolean;
  highlightLengthStart: number;
  showSearch: boolean;
  filterMode: boolean;
};