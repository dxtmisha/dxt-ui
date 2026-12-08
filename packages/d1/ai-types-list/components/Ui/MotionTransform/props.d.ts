// md5:d4881126a62d970ea1fa3d2382321018 true
import { type MotionTransformPropsBasic } from '@dxtmisha/constructor/MotionTransform';

export declare const propsValues: {
    animationHeadPosition: string[];
    adaptive: string[];
};

type PropsToken = {
    section?: boolean;
    animationHeadPosition?: 'top' | 'toBottom';
    adaptive?: 'planeAlways' | 'planeSm' | 'planeMd' | 'planeLg' | 'planeXl' | 'plane2xl';
};

/** Motion transform component properties. @keywords motion, transform, animation, props */
export type MotionTransformProps = MotionTransformPropsBasic & PropsToken;

/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;