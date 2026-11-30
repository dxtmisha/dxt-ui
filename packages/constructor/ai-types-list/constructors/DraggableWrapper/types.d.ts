// md5:e9c7009c805767bee24511dce0d9e1cc true
import type { ConstrClass } from '@dxtmisha/functional';
export type DraggableWrapperComponents = {};
export type DraggableWrapperEmits = {
  drop: [parameters: DraggableWrapperEventParameters];
  position: [parameters: DraggableWrapperEventParameters];
};
export interface DraggableWrapperExpose {
  /** Helper method to calculate the reordered array after a drop. @keywords draggable, reorder, drop, array */
  toNewPosition<T extends { value?: unknown }>(values: readonly T[], parameters: DraggableWrapperEventParameters): T[];
}
export interface DraggableWrapperSlots {
  /** Default slot containing the draggable children. @keywords slot, default, draggable */
  default?(props: DraggableWrapperControl): any;
}
export type DraggableWrapperClasses = {
  main: ConstrClass;
  item: string;
  square: string;
};