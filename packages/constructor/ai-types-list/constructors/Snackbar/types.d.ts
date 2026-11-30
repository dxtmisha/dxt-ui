// md5:4d12ba89effdc9e1c20dcb965fc6b395 true
import type { ConstrClass } from '@dxtmisha/functional';

export type SnackbarComponents = SnackbarItemComponentInclude;

export type SnackbarEmits = {
    /** Triggered when a notification is shown. @keywords snackbar show event */
    show: [value: string, item: SnackbarValue];
    /** Triggered when a notification is hidden. @keywords snackbar hide event */
    hide: [value: string, item: SnackbarValue];
};

export interface SnackbarExpose {
    /** Checks whether any notification items exist. @keywords snackbar has items */
    isItem(): boolean;
    /** Adds a new notification item. @keywords snackbar add notification */
    add(item: SnackbarValue): void;
    /** Removes a notification by value. @keywords snackbar remove notification */
    remove(value: string): void;
    /** Clears all notifications. @keywords snackbar clear notifications */
    clear(): void;
}

export interface SnackbarSlots {
}

export type SnackbarClasses = {
    main: ConstrClass;
    item: string;
    space: string;
    priority: string;
};