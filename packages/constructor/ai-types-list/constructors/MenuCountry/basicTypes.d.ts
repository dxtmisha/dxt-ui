// md5:b4a0d8f37b494a399edeee65fb33d0ba true
import type { Ref } from 'vue';
import type { ConstrBind, GeoFlagNational, ListType } from '@dxtmisha/functional';
/** Menu country list item supporting group entries for alternative codes. @keywords menu, country, list, item */
export type MenuCountryListItem = ConstrBind<ListItemPropsBasic & Partial<Omit<GeoFlagNational, 'value'>> & {
  type?: ListType;
  index?: string;
  search?: string;
  value?: string | MenuCountryListItem[];
}>;
export type MenuCountryComponentInclude = {
  menuCountry?: object;
};
export interface MenuCountryExposeInclude extends MenuExposeInclude {
  /** Returns the menu country element reference. @keywords menu, country, element, ref */
  getMenuCountryElement(): Ref<ConstrBind<MenuCountryExpose> | undefined>;
}
export type MenuCountryPropsInclude<MenuCountry extends MenuCountryPropsBasic = MenuCountryPropsBasic> = {
  disabled?: boolean;
  disableFocusReturn?: boolean;
  countryList?: string[];
  highlightLengthStart?: number;
  showSearch?: boolean;
  filterMode?: boolean;
  menuCountryAttrs?: ConstrBind<MenuCountry>;
};