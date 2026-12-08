// md5:9d522e6178edfe0c956d1aceb4bcf77e true
import { type TableItemPropsBasic } from '@dxtmisha/constructor/TableItem';

/** Available property values for alignment options. @keywords table, item, values, align */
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

/** Table item component properties. @keywords table, item, props */
export type TableItemProps = TableItemPropsBasic & PropsToken;

/** Default property values. @keywords defaults, table, item */
export declare const defaults: Record<never, never>;