// md5:2ba062a038e611fcc1591a7405f10768 true
import type { ConstrClass } from '@dxtmisha/functional';

export type ListMenuComponents = WindowComponentInclude;
export type ListMenuEmits = WindowEmitsInclude;
export interface ListMenuExpose extends WindowExposeInclude {}
export interface ListMenuSlots {
  /** Slot for the menu header @keywords head, header */
  head?(props: WindowControlItem): any;
  /** Slot for the menu list content @keywords list, content */
  list?(props: any): any;
}
export type ListMenuClasses = {
  main: ConstrClass;
  head: string;
  list: string;
};