// md5:6c5c04bc1aba025f765a7f882404f1a0 true
import { type ActionSheetPropsBasic } from '@dxtmisha/constructor/ActionSheet';
export declare const propsValues: {
    width: string[];
};
type PropsToken = {
    width?: 'sm' | 'md' | 'lg' | 'auto';
};
/** Action sheet component properties. @keywords actionsheet, props */
export type ActionSheetProps = ActionSheetPropsBasic<WindowProps, BarsProps, ActionsProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;