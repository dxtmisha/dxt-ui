// md5:8569e3aaabc203e666c07ed676f5f7a6 true
import { type ListMenuPropsBasic } from '@dxtmisha/constructor/ListMenu';

export declare const propsValues: {
    axis: string[];
};

type PropsToken = {
    open?: boolean;
    axis?: 'x' | 'y';
    divider?: boolean;
};

/** List menu component properties. @keywords list, menu, props */
export type ListMenuProps = ListMenuPropsBasic<WindowProps> & PropsToken;

export declare const defaults: Record<never, never>;