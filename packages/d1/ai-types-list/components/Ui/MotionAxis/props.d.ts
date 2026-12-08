// md5:550f9124d6f5f7368e754c1ac0ae3448 true
import { type MotionAxisPropsBasic } from '@dxtmisha/constructor/MotionAxis';

export declare const propsValues: {
    axis: string[];
    direction: string[];
};
type PropsToken = {
    axis?: 'x' | 'y' | 'z';
    direction?: 'next' | 'back' | 'auto';
};
/** Motion axis component properties. @keywords motion, axis, props */
export type MotionAxisProps = MotionAxisPropsBasic & PropsToken;
export declare const defaults: Record<never, never>;