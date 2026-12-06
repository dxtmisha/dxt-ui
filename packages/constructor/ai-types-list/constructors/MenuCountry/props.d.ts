// md5:cbcae86773439d57a46a2e58769743a6 true
import type { ListSelectedList } from '@dxtmisha/functional';

type MenuCountryPropsToken = {};

/** Basic properties for the MenuCountry component. @keywords menu, country, props */
export type MenuCountryPropsBasic<Menu extends MenuPropsBasic = MenuPropsBasic> = MenuPropsInclude<Menu> & ModelPropsSelected<ListSelectedList> & {
    /** List of selected items. */
    selected?: ListSelectedList;
    /** Filter countries by ISO 3166-1 alpha-2 codes. */
    list?: string[];
    /** Whether to show the phone code. */
    showPhoneCode?: boolean;
    /** Starting length for search highlighting. */
    highlightLengthStart?: number;
    /** Whether to show the search input. */
    showSearch?: boolean;
    /** Whether to enable filtering mode. */
    filterMode?: boolean;
    /** Whether selection is determined by value. */
    isSelectedByValue?: boolean;
    /** Representation language. */
    language?: string;
};

/** MenuCountry component properties. @keywords menu, country, props */
export type MenuCountryProps = MenuCountryPropsBasic & MenuCountryPropsToken;

/** Default property values for MenuCountry. @keywords menu, country, defaults */
export declare const defaultsMenuCountry: {
    modelSelected: undefined;
    selected: undefined;
    isSelectedByValue: boolean;
    highlightLengthStart: number;
    showSearch: boolean;
    filterMode: boolean;
};