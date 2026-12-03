// md5:410ac712083821f4a96d844cfd32953a true
type AlertLinkPropsToken = {
    divider?: boolean;
};
export type AlertLinkPropsBasic = LabelProps & EventClickProps;
export type AlertLinkProps = AlertLinkPropsBasic & AlertLinkPropsToken;
/** Default property values for AlertLink @keywords alert link defaults */
export declare const defaultsAlertLink: {
    divider: boolean;
};