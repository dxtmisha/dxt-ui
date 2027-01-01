// md5:4f8beee4304832e9531a882538c7b64a true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component includes required by SelectionCard. @keywords selectionCard components includes */
export type SelectionCardComponents = IconComponentInclude & ImageComponentInclude & BadgeComponentInclude;
/** Events emitted by SelectionCard, including model and selection updates. @keywords selectionCard events emits */
export type SelectionCardEmits = ModelEmits<boolean> & ModelEmitsSelected<SelectionCardValue> & {
    /** Emitted when the card selection state changes. @keywords change event selected */
    change: [
        selected: boolean,
        data: SelectionCardEventData
    ];
};
/** Public API exposed by SelectionCard. @keywords selectionCard expose api selected toggle focus */
export interface SelectionCardExpose extends ConstrExpose<HTMLLabelElement, object> {
    /** Whether the card is currently selected. */
    isSelected: () => boolean;
    /** Toggles selection state when enabled. */
    toggle: () => boolean;
    /** Moves focus to the hidden native input. */
    focus: () => void;
}
/** Slots available in SelectionCard. @keywords selectionCard slots content */
export interface SelectionCardSlots {
    /** Extra content appended to the card. */
    default?(props: SelectionCardSlotData): any;
    /** Custom leading icon/image area. */
    leading?(props: SelectionCardSlotData): any;
    /** Custom label content. */
    label?(props: SelectionCardSlotData): any;
    /** Custom description content. */
    description?(props: SelectionCardSlotData): any;
    /** Custom caption content. */
    caption?(props: SelectionCardSlotData): any;
    /** Custom header metadata (price, ETA). */
    meta?(props: SelectionCardSlotData): any;
    /** Custom badge content. */
    badge?(props: SelectionCardSlotData): any;
    /** Custom footer area. */
    footer?(props: SelectionCardSlotData): any;
}
/** CSS class names for SelectionCard sub-elements. @keywords selectionCard classes styles */
export type SelectionCardClasses = {
    /** Root element classes. */
    main: ConstrClass;
    input: string;
    indicator: string;
    leading: string;
    image: string;
    icon: string;
    content: string;
    header: string;
    label: string;
    badge: string;
    meta: string;
    description: string;
    caption: string;
    footer: string;
};