// md5:702b1ce91a66eb7c76cb779eb9ad2e37 true
import { type ConstrClass, type ConstrExpose } from '@dxtmisha/functional';
export type AlertComponents = IconComponentInclude & ButtonComponentInclude & ActionsComponentInclude & AlertLinkComponentInclude;
export type AlertEmits = AlertLinkEmitsInclude & ActionsEmitsInclude & EventClickEmits & {
    /** Emitted after the alert finishes its close transition. @keywords close, transition */
    close: [];
};
export interface AlertExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface AlertSlots extends LabelSlots, DescriptionSlots {
    /** Trailing content slot. @keywords trailing, slot */
    trailing?(props: any): any;
    /** Body content slot. @keywords body, slot */
    body?(props: any): any;
}
export type AlertClasses = {
    main: ConstrClass;
    icon: string;
    trailing: string;
    context: string;
    label: string;
    description: string;
    body: string;
    button: string;
    buttons: string;
    buttonClose: string;
    links: string;
    linksItem: string;
    actions: string;
};