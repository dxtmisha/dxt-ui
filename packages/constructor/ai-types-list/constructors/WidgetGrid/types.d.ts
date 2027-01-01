// md5:c5291da1b177873b64647ba2ac22b7fc true
import type { ConstrClass } from '@dxtmisha/functional';
export type WidgetGridComponents = WidgetComponentInclude;
/** Available grid events. @keywords widget grid events update:list change */
export type WidgetGridEmits = {
    'update:list': [list: WidgetGridItem[]];
    'change': [data: WidgetGridChange];
};
/** Public grid methods for moving and resizing widgets. @keywords widget grid move resize */
export interface WidgetGridExpose {
    /** Moves a widget. @keywords widget grid move */
    move(value: string, x: number, y?: number): boolean;
    /** Resizes a widget. @keywords widget grid resize */
    resize(value: string, width: number, height: number): boolean;
}
/** Available grid slots. @keywords widget grid slots */
export interface WidgetGridSlots {
    /** Static widgets used without the list. @keywords widget grid static default slot */
    default?(props: any): any;
    /** List widget content. @keywords widget grid item slot */
    item?(props: WidgetGridSlotData): any;
}
/** Grid CSS classes. @keywords widget grid classes */
export type WidgetGridClasses = {
    /** Root element classes. @keywords widget grid root classes */
    main: ConstrClass;
    body: string;
    widget: string;
    placeholder: string;
    status: string;
    hint: string;
};