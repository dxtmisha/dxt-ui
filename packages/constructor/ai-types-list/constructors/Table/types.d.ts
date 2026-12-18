// md5:ce8bb0474da8b0114420ed015e69b51f true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TableComponents = TableRecordComponentInclude & ScrollStickyComponentInclude;
export type TableEmits = TableRecordEmits;
export type TableExpose = ConstrExpose<HTMLElement, object>;
/** Available table slots @keywords table, slots */
export type TableSlots<Item = any, Value = any> = CaptionSlots & TableRecordItemSlots<Item, Value> & {
    /** Custom table header slot @keywords header, slot */
    header?(props: {
        columns: string[];
    }): any;
    /** Custom table footer slot @keywords footer, slot */
    foot?(props: {
        columns: string[];
    }): any;
    /** Custom table items slot @keywords items, slot */
    items?(props: {
        columns: string[];
    }): any;
    /** Custom table body slot @keywords body, slot */
    body?(props: any): any;
};
export type TableClasses = {
    main: ConstrClass;
    table: string;
    colgroup: string;
    col: string;
    header: string;
    foot: string;
    items: string;
    caption: string;
};