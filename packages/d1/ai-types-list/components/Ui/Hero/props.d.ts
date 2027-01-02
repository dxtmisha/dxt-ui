// md5:8236556a326274b3b4326e0e6bd11c1f true
import { type HeroPropsBasic } from '@dxtmisha/constructor/Hero';

/** Available option values for Hero properties. @keywords Hero propsValues options mediaPosition align */
export declare const propsValues: {
    mediaPosition: string[];
    align: string[];
};

type PropsToken = {
    mediaPosition?: 'background' | 'start' | 'end' | 'top' | 'bottom';
    align?: 'start' | 'center' | 'end';
};

/** Hero component incoming properties extending base props with token options. @keywords Hero props properties type mediaPosition align */
export type HeroProps = HeroPropsBasic & PropsToken;

/** Default values for Hero component properties. @keywords Hero defaults properties values */
export declare const defaults: Record<never, never>;