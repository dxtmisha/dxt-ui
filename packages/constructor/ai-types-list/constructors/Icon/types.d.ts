// md5:7b887f49c400b5976db723b56548ac79 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components to include for icon functionality. @keywords icon components include */
export type IconComponents = ImageComponentInclude;
/** Icon event handlers. @keywords icon events emits */
export type IconEmits = ImageEmitsInclude & EventClickEmits;
/** Icon public API. @keywords icon expose active api */
export interface IconExpose extends EventClickExpose, ConstrExpose<HTMLElement, object> {
    /** Whether the icon is currently active. @keywords icon active state */
    isActive(): boolean;
}
/** Icon slots. @keywords icon slots default */
export interface IconSlots {
    /** Slot for custom icon content. @keywords icon slot custom content */
    default?(props: unknown): any;
}
/** Icon CSS classes. @keywords icon classes css */
export type IconClasses = {
    /** Root element classes. @keywords icon root classes */
    main: ConstrClass;
    /** Icon element classes. @keywords icon element classes */
    icon: string;
    /** Active icon element classes. @keywords icon active classes */
    iconActive: string;
};