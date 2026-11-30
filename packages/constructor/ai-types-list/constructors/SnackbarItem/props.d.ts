// md5:a6400a13415d8b02ade6a761a63489b1 true
import type { Component } from 'vue';
import type { ConstrBind } from '@dxtmisha/functional';

type SnackbarItemPropsToken = {
    success?: boolean;
    error?: boolean;
};

/**
 * Basic incoming properties for SnackbarItem component.
 * @keywords snackbar item props, notification properties, toast item
 */
export type SnackbarItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic> = LabelProps & DescriptionProps & IconTrailingPropsInclude<Icon> & ActionsPropsInclude<Actions> & AriaRolePropsInclude & AriaLivePropsInclude & TextClosePropsInclude & AreaPropsInclude & {
    /** Button configuration or label text */
    button?: string | number | ConstrBind<Button>;
    /**
     * Trusted HTML content for notification.
     * @warning Caller must sanitize untrusted HTML to prevent XSS.
     */
    html?: string;
    /** Custom notification component */
    component?: Component | string;
    /** Properties for custom component */
    componentProps?: object;
    /** Unique identifier or value for item */
    value?: string;
    /** Whether to display a close button */
    closeButton?: boolean;
    /** Close button icon */
    iconClose?: IconValue<Icon>;
};

/** Properties for SnackbarItem component @keywords snackbar item props */
export type SnackbarItemProps = SnackbarItemPropsBasic & SnackbarItemPropsToken;

/** Default property values for SnackbarItem @keywords snackbar defaults */
export declare const defaultsSnackbarItem: {
    area: string;
    closeButton: boolean;
};