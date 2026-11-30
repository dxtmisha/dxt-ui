// md5:5c6dee9d5392eafcfc0d5d7d3c1388e2 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Components required for InputPhoneDialCode functionality. @keywords phone, dial, code, component */
export type InputPhoneDialCodeComponentInclude = {
    /** InputPhoneDialCode component configuration */
    inputPhoneDialCode?: object;
};

/** Inclusion properties for the input phone dial code component. @keywords phone, dial, code, props */
export type InputPhoneDialCodePropsInclude<InputPhoneDialCode extends InputPhoneDialCodePropsBasic = InputPhoneDialCodePropsBasic> = {
    /** Whether the input phone dial code is disabled */
    disabled?: boolean;
    /** Whether the input phone dial code is read-only */
    readonly?: boolean;
    /** Allowed list of country codes (ISO 3166-1 alpha-2) */
    countryList?: string[];
    /** Additional attributes for the InputPhoneDialCode component */
    inputPhoneDialCodeAttrs?: ConstrBind<InputPhoneDialCode>;
};