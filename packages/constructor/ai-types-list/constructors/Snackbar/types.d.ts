// md5:d0df01cda2843e567331c1bff2913dfd true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SnackbarComponents = SnackbarItemComponentInclude;
export type SnackbarEmits = {
    /** Event triggered when notification is shown @keywords snackbar, show, event */
    show: [
        value: string,
        item: SnackbarValue
    ];
    /** Event triggered when notification is hidden @keywords snackbar, hide, event */
    hide: [
        value: string,
        item: SnackbarValue
    ];
};
export interface SnackbarExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Reactive state indicating if notifications exist @keywords snackbar, isItem, state */
    isItem(): boolean;
    /** Adds a new notification @keywords snackbar, add, notification */
    add(item: SnackbarValue): void;
    /** Removes a notification by its value @keywords snackbar, remove, notification */
    remove(value: string): void;
    /** Clears all notifications @keywords snackbar, clear, notifications */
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