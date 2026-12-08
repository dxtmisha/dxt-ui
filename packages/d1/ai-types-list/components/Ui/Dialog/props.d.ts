// md5:68850bf8c64e810d4c6b4975b32a9676 true
import { type DialogPropsBasic } from '@dxtmisha/constructor/Dialog';

export declare const propsValues: {
  imagePosition: string[];
  width: string[];
};

type PropsToken = {
  success?: boolean;
  error?: boolean;
  imagePosition?: 'top' | 'left' | 'adaptiveSm' | 'adaptiveMd' | 'adaptiveLg' | 'adaptiveXl' | 'adaptive2xl';
  width?: 'sm' | 'md' | 'lg' | 'auto';
};

/** Dialog component properties. @keywords dialog, properties, props */
export type DialogProps = DialogPropsBasic<WindowProps, BarsProps, IconProps, ImageProps, ButtonProps, ActionsProps> & PropsToken;

/** Default property values. @keywords dialog, defaults */
export declare const defaults: Record<never, never>;