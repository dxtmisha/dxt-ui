// md5:247d42bb1a00e2014ef64409db11c4e5 true
import { type TextareaAutosizePropsBasic } from '@dxtmisha/constructor/TextareaAutosize';

export declare const propsValues: {
    height: string[];
};

type PropsToken = {
    autosize?: boolean;
    height?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'auto';
};

/** Properties for the TextareaAutosize component. @keywords textarea, autosize, props */
export type TextareaAutosizeProps = TextareaAutosizePropsBasic & PropsToken;

/** Default property values for TextareaAutosize. @keywords textarea, autosize, defaults */
export declare const defaults: Record<never, never>;