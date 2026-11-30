// md5:6db9d48558ae9e4e2640395742b9f18c true
import type { Component } from 'vue';
import type { ConstrBind } from '@dxtmisha/functional';
import type { ResumableTimer } from '@dxtmisha/functional-basic';
/** Snackbar notification item configuration @keywords snackbar, notification, toast */
export type SnackbarValue = {
    /** Custom component for the snackbar item */
    component?: Component | string;
    /** Data properties for the snackbar item */
    data?: ConstrBind<SnackbarItemPropsBasic>;
    /** Whether the notification has high priority */
    highPriority?: boolean;
    /** Delay before auto-closing */
    delay?: number;
    /** Text value of the notification */
    value?: string;
    /** Timer instance for managing auto-close state */
    resumableTimer?: ResumableTimer;
};
export type SnackbarList = SnackbarValue[];