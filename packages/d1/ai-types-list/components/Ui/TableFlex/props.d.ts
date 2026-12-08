// md5:546bf0aea78e1766dda94173132ecd98 true
import { type TableFlexPropsBasic } from '@dxtmisha/constructor/TableFlex';
export declare const propsValues: {};
type PropsToken = {
  headerTop?: boolean;
  captionBottom?: boolean;
  bleed?: boolean;
};
/** Table flex properties. @keywords table, flex, props */
export type TableFlexProps = TableFlexPropsBasic<TableFlexItemProps, TableFlexHeaderItemProps, TableFlexRecordProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;