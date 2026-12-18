// md5:c18e57dccc1049df78cf4362fcd7ee95 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type InputPhoneComponents = FieldComponentInclude & MaskComponentInclude & InputPhoneDialCodeComponentInclude;
export type InputPhoneEmits = FieldBasicEmits & ModelEmitsCountry & ModelEmitsDigits & ModelEmitsE164;
export interface InputPhoneExpose extends FieldBasicExpose, ConstrExpose<HTMLElement, object> {
    /** Returns current phone metadata context @keywords phone, detail, metadata */
    getDetail: () => InputPhoneDetail;
}
export interface InputPhoneSlots extends FieldSlotsInclude {}
export type InputPhoneClasses = {
    main: ConstrClass;
};