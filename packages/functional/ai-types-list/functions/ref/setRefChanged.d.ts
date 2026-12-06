// md5:187e60887594756df08e0de294027d7b true
import { type Ref } from 'vue';
/** Updates a reactive ref only if the value differs, returning true if changed. @keywords vue ref reactivity update mutate change */
export declare function setRefChanged<T>(item: Ref<T>, value: T): boolean;