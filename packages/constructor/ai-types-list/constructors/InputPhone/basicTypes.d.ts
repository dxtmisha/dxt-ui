// md5:ed5db4c7194c5ae7f34ef542c5668b7e true
import type { GeoPhoneMapInfoFull } from '@dxtmisha/functional';
export type InputPhoneFormatOutput = 'mask' | 'e164' | 'digits';
export interface InputPhoneResolved {
    country: string;
    format: string;
}
/** Phone metadata context including mask completeness state. @keywords phone, metadata, completeness */
export interface InputPhoneDetail extends GeoPhoneMapInfoFull {
    isFull: boolean;
}
/** Context passed to custom phone validation callbacks. @keywords phone, validation context */
export interface InputPhoneValidationContext extends InputPhoneDetail {
    value: string;
}
/** Phone validation pattern or validator callback returning boolean or error message. @keywords phone, validation rule, validator */
export type InputPhoneMatchRule = string | RegExp | ((context: InputPhoneValidationContext) => boolean | string);
/** Phone validation rule or map of rules indexed by country code. @keywords phone, validation, country rules */
export type InputPhoneMatch = InputPhoneMatchRule | Record<string, InputPhoneMatchRule>;