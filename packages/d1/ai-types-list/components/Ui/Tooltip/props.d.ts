// md5:f9ebf8711a927d474f77689a4de5f560 true
import { type TooltipPropsBasic } from '@dxtmisha/constructor/Tooltip';
export declare const propsValues: {
  maxWidth: string[];
};
type PropsToken = {
  interactive?: boolean;
  embedded?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg';
};
/** Tooltip component properties contract. @keywords tooltip, props */
export type TooltipProps = TooltipPropsBasic<ArrowProps> & PropsToken;
/** Default property values. @keywords tooltip, defaults */
export declare const defaults: Record<never, never>;