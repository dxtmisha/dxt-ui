// md5:ace5285b7399bb95a34601fde9906692 true
import type { ConstrClass, NumberOrStringOrBoolean, ConstrExpose } from '@dxtmisha/functional';
export type MenuCountryComponents = MenuComponentInclude;
/** Available component events @keywords emits, events, updateValue */
export type MenuCountryEmits = ModelEmitsSelected & EventClickEmits & WindowEmitsInclude & {
    /** Emitted when value updates */
    updateValue: [value?: NumberOrStringOrBoolean];
};
export interface MenuCountryExpose extends MenuExposeInclude, ConstrExpose<HTMLDivElement, object> {}
/** Available component slots @keywords slots, control */
export interface MenuCountrySlots extends MenuSlotInclude {
    /** Control slot for window management */
    control?(props: MenuControlItem): any;
}
export type MenuCountryClasses = {
    main: ConstrClass;
};