// md5:a42acc0db91539b6e5ef106ab463e663 true
import type { ConstrClass, NumberOrStringOrBoolean } from '@dxtmisha/functional';

export type MenuCountryComponents = MenuComponentInclude;

/** Supported events for country menu component @keywords events, emits */
export type MenuCountryEmits = ModelEmitsSelected & EventClickEmits & WindowEmitsInclude & {
  /** Value update event @keywords event, update */
  updateValue: [value?: NumberOrStringOrBoolean];
};

export interface MenuCountryExpose extends MenuExposeInclude {}

export interface MenuCountrySlots extends MenuSlotInclude {
  /** Control slot for window management @keywords slot, control */
  control?(props: MenuControlItem): any;
}

export type MenuCountryClasses = {
  main: ConstrClass;
};