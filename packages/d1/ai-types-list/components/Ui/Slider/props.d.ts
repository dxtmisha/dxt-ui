// md5:1ef8c5e626aed2af25d40a2e88e8922f true
import { type SliderPropsBasic } from '@dxtmisha/constructor/Slider';
/** Available token values for slider properties. @keywords slider props values token options */
export declare const propsValues: {
	size: string[];
	palette: string[];
};
type PropsToken = {
	selected?: boolean;
	disabled?: boolean;
	vertical?: boolean;
	size?: 'xs' | 'sm' | 'md' | 'lg';
	palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Slider component props combining base slider props with token options. @keywords slider props tokens size palette selected disabled vertical */
export type SliderProps = SliderPropsBasic & PropsToken;
/** Default slider property values. @keywords slider defaults property */
export declare const defaults: Record<never, never>;