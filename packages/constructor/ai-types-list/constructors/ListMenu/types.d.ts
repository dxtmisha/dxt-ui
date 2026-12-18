// md5:db637f18b61837c4ebb1ea66e0f8d399 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ListMenuComponents = WindowComponentInclude;
export type ListMenuEmits = WindowEmitsInclude;
export interface ListMenuExpose extends WindowExposeInclude, ConstrExpose<HTMLDivElement, object> {}
/** Available slots for ListMenu @keywords list menu slots */
export interface ListMenuSlots {
    /** Slot for the menu header */
    head?(props: WindowControlItem): any;
    /** Slot for the menu list content */
    list?(props: any): any;
}
export type ListMenuClasses = {
    main: ConstrClass;
    head: string;
    list: string;
};