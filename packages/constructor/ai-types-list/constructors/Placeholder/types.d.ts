// md5:1ef79c958b6e0f7df59c977e4e97ea7c true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type PlaceholderComponents = ImageComponentInclude & ActionsComponentInclude;
export type PlaceholderEmits = ImageEmitsInclude & ActionsEmitsInclude;
export interface PlaceholderExpose extends ConstrExpose<HTMLDivElement, object> {
}
export interface PlaceholderSlots extends LabelSlots, DescriptionSlots {
    /** Context slot inserted between description and actions. */
    context?(props?: Record<string, unknown>): VNode[];
}
export type PlaceholderClasses = {
    main: ConstrClass;
    image: string;
    label: string;
    description: string;
    actions: string;
};