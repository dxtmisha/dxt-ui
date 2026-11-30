// md5:2ac0b00002eade6156745fc7468a16c4 true
import type { ConstrClass } from '@dxtmisha/functional';

export type InputPhoneComponents = FieldComponentInclude & MaskComponentInclude & InputPhoneDialCodeComponentInclude;

export type InputPhoneEmits = FieldBasicEmits & ModelEmitsCountry & ModelEmitsDigits & ModelEmitsE164;

export interface InputPhoneExpose extends FieldBasicExpose {
    /** Returns current phone metadata context. @keywords phone, metadata, detail */
    getDetail: () => InputPhoneDetail;
}

export interface InputPhoneSlots extends FieldSlotsInclude {}

export type InputPhoneClasses = {
    main: ConstrClass;
};