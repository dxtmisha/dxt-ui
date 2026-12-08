// md5:3ad353cd981b7ea850ac5cff94b0ce9e true
import { type TableFlexItemPropsBasic } from '@dxtmisha/constructor/TableFlexItem';

export declare const propsValues: {
  align: string[];
  alignVertical: string[];
};

type PropsToken = {
  selected?: boolean;
  disabled?: boolean;
  align?: 'left' | 'center' | 'right';
  alignVertical?: 'top' | 'center' | 'bottom';
  dividerX?: boolean;
  dividerY?: boolean;
  labelClamp?: boolean;
  stickyTop?: boolean;
  stickyLeft?: boolean;
};

/** Table flex item properties. @keywords table, flex, item, props */
export type TableFlexItemProps = TableFlexItemPropsBasic & PropsToken;

/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;