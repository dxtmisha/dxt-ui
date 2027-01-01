// md5:6f0604f5e21f6edb07629a4fa744b994 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Month style or full Intl options. @keywords formattedDate date month Intl options style */
export type FormattedDateOptions = Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions;
/** Component map for including the FormattedDate component. @keywords formattedDate component include map */
export type FormattedDateComponentInclude = {
    /** FormattedDate component configuration. @keywords formattedDate component configuration */
    formattedDate?: object;
};
/** Props for configuring an embedded FormattedDate. @keywords formattedDate props include attributes */
export type FormattedDatePropsInclude<FormattedDate extends FormattedDatePropsBasic = FormattedDatePropsBasic> = {
    /** Additional attributes for FormattedDate. @keywords formattedDate attrs additional attributes */
    formattedDateAttrs?: ConstrBind<FormattedDate>;
};