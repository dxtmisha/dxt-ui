// md5:479e51457314da57d29bbb28630babf9 true
import { type PlaceholderPropsBasic } from '@dxtmisha/constructor/Placeholder';

export declare const propsValues: {
    size: string[];
};

type PropsToken = {
    size?: 'sm' | 'md' | 'lg';
};

/** Placeholder properties. @keywords placeholder, props */
export type PlaceholderProps = PlaceholderPropsBasic<ImageProps, ActionsProps> & PropsToken;

/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;