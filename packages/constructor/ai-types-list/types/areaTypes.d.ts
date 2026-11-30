// md5:a0d703d40528d2751e6f02cf15384d85 true
import type { InjectionKey } from 'vue';
import type { RefOrNormal } from '@dxtmisha/functional';

export type AreaPropsInclude = {
    area?: string;
};

/** Injection key for the area property. @keywords area, injection key */
export declare const AREA_PROP_NAME: InjectionKey<RefOrNormal<string | undefined>>;