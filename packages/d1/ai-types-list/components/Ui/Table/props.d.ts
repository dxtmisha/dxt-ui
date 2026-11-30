// md5:703fccaf4ab90206fc79c7faaf84e311 true
import { type TablePropsBasic } from '@dxtmisha/constructor/Table';

export declare const propsValues: {};

type PropsToken = {
    headerTop?: boolean;
    captionBottom?: boolean;
    bleed?: boolean;
};

/** Table component properties combining base table options with layout tokens. @keywords table, props, configuration */
export type TableProps = TablePropsBasic<TableItemProps, TableHeaderItemProps, TableRecordProps> & PropsToken;

/** Default property values for table configuration. @keywords table, defaults */
export declare const defaults: object;