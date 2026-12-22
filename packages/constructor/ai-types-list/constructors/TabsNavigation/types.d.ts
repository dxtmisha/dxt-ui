// md5:66b6c4104e396b620d0fbf5aa25d4773 true
import type { ConstrClass, ConstrItem, ListSelectedList, ConstrExpose } from '@dxtmiha/functional';

export type TabsNavigationComponents = HorizontalScrollComponentInclude & TabItemComponentInclude;

export type TabsNavigationEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;

/** Public expose API of the tabs navigation component. @keywords tabs navigation expose ids map */
export interface TabsNavigationExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns a map of item values to their unique DOM identifiers. @keywords ids map elements */
  ids(): TabsNavigationIdsList;
}

/** Available slots of the tabs navigation component. @keywords tabs navigation slots leading trailing */
export interface TabsNavigationSlots {
  leading?(props: ConstrItem): any;
  trailing?(props: ConstrItem): any;
}

export type TabsNavigationClasses = {
  main: ConstrClass;
  item: string;
};