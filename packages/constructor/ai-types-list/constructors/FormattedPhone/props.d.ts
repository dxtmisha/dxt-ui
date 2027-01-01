// md5:283e782fbc1f98c26407ad8ad1222480 true
type FormattedPhonePropsToken = {};
export type FormattedPhonePropsBasic = {
    /** Phone number with country code. @keywords phone number value formatting */
    value?: NumberOrString;
    /** Whether to format the value. @keywords formatting flag format phone */
    formatting?: boolean;
    /** Text shown instead of an empty or invalid value. @keywords invalid fallback placeholder */
    valueInvalid?: string;
};
export type FormattedPhoneProps = FormattedPhonePropsBasic & FormattedPhonePropsToken;
/** Default values for FormattedPhone properties. @keywords defaults formatted phone */
export declare const defaultsFormattedPhone: {
    formatting: boolean;
    valueInvalid: string;
};