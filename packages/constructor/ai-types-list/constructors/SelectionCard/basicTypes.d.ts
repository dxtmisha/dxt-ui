// md5:d41e8032e319522b542a2e39b18c7774 true
import type { ConstrBind } from '@dxtmicha/functional';

/** Group selection value for SelectionCard: single radio value or array for multiple checkboxes. @keywords selection card value group */
export type SelectionCardValue = string | number | (string | number)[] | undefined;

/** Event payload emitted when a SelectionCard changes. @keywords selection card event change payload */
export type SelectionCardEventData = {
    /** Whether the card is selected after the action. */
    selected: boolean;
    /** Resulting standalone or group model value. */
    value: SelectionCardValue | boolean;
    /** Variant value configured on this card. */
    valueVariant?: string | number;
};

/** Context passed to SelectionCard slots. @keywords selection card slot context */
export type SelectionCardSlotData = {
    /** Whether the card is selected. */
    selected: boolean;
    /** Whether the card is disabled. */
    disabled: boolean;
    /** Whether the card is read-only. */
    readonly: boolean;
    /** Whether multi-select checkbox mode is active. */
    multiple: boolean;
    /** Toggles the selection state. */
    toggle: () => boolean;
};

/** Component map for including the SelectionCard component. @keywords selection card component include map */
export type SelectionCardComponentInclude = {
    /** SelectionCard component configuration. */
    selectionCard?: object;
};

/** Props used to configure an embedded SelectionCard. @keywords selection card props include attrs */
export type SelectionCardPropsInclude<SelectionCard extends SelectionCardPropsBasic = SelectionCardPropsBasic> = {
    /** Additional attributes for SelectionCard. */
    selectionCardAttrs?: ConstrBind<SelectionCard>;
};