// md5:39f7842ac7a17732583228bcd55e8a2b true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SnackbarItemComponents = IconComponentInclude & ButtonComponentInclude & ActionsComponentInclude;
/** Available events for the snackbar item @keywords emits, events, snackbar */
export type SnackbarItemEmits = ActionsEmitsInclude & EventClickEmits & {
    /** Event triggered when the notification is closed @keywords close, dismiss */
    close: [
        value: string | undefined
    ];
};
export interface SnackbarItemExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Available slots for the snackbar item @keywords slots, snackbar */
export interface SnackbarItemSlots extends LabelSlots, DescriptionSlots {
    /** Slot for the notification body content @keywords body, content */
    body?(props: any): any;
}
/** CSS class definitions for snackbar item elements @keywords classes, styles, snackbar */
export type SnackbarItemClasses = {
    /** Main root element classes */
    main: ConstrClass;
    tool: string;
    icon: string;
    trailing: string;
    context: string;
    label: string;
    description: string;
    body: string;
    button: string;
    close: string;
    actions: string;
};