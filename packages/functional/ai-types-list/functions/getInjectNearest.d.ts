// md5:33235b09781b8fc332ccea87b244de39 true
import { type InjectionKey } from 'vue';
/** Traverses Vue provide/inject prototype chain for nearest non-nullish value, unwrapping refs and preserving falsy values. @keywords vue, inject, provide, nearest, unwrap, ref */
export declare function getInjectNearest<T = unknown, D = undefined>(key: InjectionKey<RefOrNormal<T>> | string, defaultValue?: D | (() => D)): InjectedValue<unknown extends T ? T : NonNullable<T>, D>;