// md5:5d8bdc4e4f32c3318af8cee3f2b8a5ae true
import type { Component } from 'vue';
import type { ConstrBind } from '@dxtmisha/functional';

type SkeletonItemPropsToken = {
    text?: boolean;
    textVariant?: boolean;
    background?: boolean;
    backgroundVariant?: boolean;
    border?: boolean;
    borderVariant?: boolean;
};

/** Basic configuration properties for the skeleton item element. @keywords skeleton, item, props */
export type SkeletonItemPropsBasic = {
    /** Tag name or component for the skeleton element. */
    tag?: string | Component;
    /** Attributes for the HTML element. */
    itemAttrs?: ConstrBind;
    /** Static text content to render instead of random text. */
    label?: string | number;
    /** Expected length or range of lengths for the random text. */
    length?: string | number | readonly [number, number];
};

/** Complete skeleton item properties including style tokens. @keywords skeleton, item, props, tokens */
export type SkeletonItemProps = SkeletonItemPropsBasic & SkeletonItemPropsToken;

/** Default property values for the skeleton item component. @keywords skeleton, item, defaults */
export declare const defaultsSkeletonItem: {
    tag: string;
    length: number;
};