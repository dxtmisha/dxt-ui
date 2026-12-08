// md5:d83f891ecee529b0688fffcd03c4028e true
import { type TablePropsBasic } from '@dxtmisha/constructor/Table';
export declare const propsValues: {};
type PropsToken = {
    headerTop?: boolean;
    captionBottom?: boolean;
    bleed?: boolean;
};
/** Incoming table component properties. @keywords table, properties */
export type TableProps = TablePropsBasic<TableItemProps, TableHeaderItemProps, TableRecordProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;