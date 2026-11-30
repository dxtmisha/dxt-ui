// md5:157f30ad5c273c69d1bc6d4c8fcfb3e7 true
import type { ListSelectedList } from '@dxtmisha/functional';
type MenuCountryPropsToken = {};
/** Basic properties for MenuCountry component. @keywords menu, country, props */
export type MenuCountryPropsBasic<Menu extends MenuPropsBasic = MenuPropsBasic> = MenuPropsInclude<Menu> & ModelPropsSelected<ListSelectedList> & {
    /** Selected item list */
    selected?: ListSelectedList;
    /** Filter countries by ISO 3166-1 alpha-2 codes */
    list?: string[];
    /** Whether to display the phone code */
    showPhoneCode?: boolean;
    /** Minimum query length to trigger search highlighting */
    highlightLengthStart?: number;
    /** Whether to display the search input */
    showSearch?: boolean;
    /** Whether filter mode is enabled */
    filterMode?: boolean;
    /** Whether selection is determined by value */
    isSelectedByValue?: boolean;
    /** Display language code */
    language?: string;
};
/** MenuCountry component properties. @keywords menu, country, props */
export type MenuCountryProps = MenuCountryPropsBasic & MenuCountryPropsToken;
/** Default property values for MenuCountry. @keywords menu, country, defaults */
export declare const defaultsMenuCountry: {
    isSelectedByValue: boolean;
    highlightLengthStart: number;
    showSearch: boolean;
    filterMode: boolean;
};