// md5:5ef59a44a16ccb010c1760c2aa16e312 true
import { type ShallowRef } from 'vue';
/** Read-only reactive global loading status; cleans up listener on scope stop (persists without scope; SSR-safe). @keywords loading, reactive, vue, shallowRef, ssr, scope */
export declare function useLoadingRef(): ShallowRef<boolean>;