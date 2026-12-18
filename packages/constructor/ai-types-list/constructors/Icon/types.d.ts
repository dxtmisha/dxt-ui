// md5:1dab2a91acce0394c9617b865a6a0dc1 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type IconComponents = ImageComponentInclude;
export type IconEmits = ImageEmitsInclude & EventClickEmits;
/** Exposed icon component properties and methods @keywords icon, expose */
export interface IconExpose extends EventClickExpose, ConstrExpose<HTMLElement, object> {
    /** Checks whether the icon is currently active @keywords icon, active, state */
    isActive(): boolean;
}
/** Available icon component slots @keywords icon, slots */
export interface IconSlots {
    /** Slot for custom icon content @keywords icon, slot, default */
    default?(props: unknown): VNode[];
}
export type IconClasses = {
    /** Root element classes */
    main: ConstrClass;
    icon: string;
    iconActive: string;
};