// md5:b771a8e5a39be2ec8293f58d4b46fcd5 true
import { type ModalPropsBasic } from '@dxtmisha/constructor/Modal';

export declare const propsValues: {
    imagePosition: string[];
    width: string[];
};

type PropsToken = {
    imagePosition?: 'top' | 'left' | 'adaptiveSm' | 'adaptiveMd' | 'adaptiveLg' | 'adaptiveXl' | 'adaptive2xl';
    width?: 'sm' | 'md' | 'lg' | 'xl' | 'auto';
};

/** Modal component properties. @keywords modal, props */
export type ModalProps = ModalPropsBasic<WindowProps, BarsProps, ActionsProps, ImageProps> & PropsToken;

/** Default property values. */
export declare const defaults: Record<never, never>;