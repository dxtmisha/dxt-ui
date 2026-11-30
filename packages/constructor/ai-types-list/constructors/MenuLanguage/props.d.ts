// md5:132fdf37c9b18edac6612afd0d0defa7 true
type MenuLanguagePropsToken = {};
export type MenuLanguagePropsBasic<Menu extends MenuPropsBasic = MenuPropsBasic> = MenuCountryPropsBasic<Menu>;
export type MenuLanguageProps = MenuLanguagePropsBasic & MenuLanguagePropsToken;
/** Default properties for MenuLanguage. @keywords menu, language, defaults */
export declare const defaultsMenuLanguage: {
    isSelectedByValue: boolean;
    highlightLengthStart: number;
    showSearch: boolean;
    filterMode: boolean;
};