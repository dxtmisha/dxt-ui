// md5:6952f9b263c02aafb385ad45efc2c4fd true
import type { Ref } from 'vue';
import type { ConstrBind } from '@dxtmisha/functional';
/** Bindings for tooltip control element (classes and event handlers). @keywords tooltip control binds */
export type TooltipControlBinds = AriaList & {
    /** CSS class for the control element */
    class: string;
    /** Click event handler */
    onClick: () => void;
    /** Focus in event handler */
    onFocusin: (event: FocusEvent) => void;
    /** Focus out event handler */
    onFocusout: (event: FocusEvent) => void;
    /** Key down event handler */
    onKeydown: (event: KeyboardEvent) => void;
    /** Mouse over event handler */
    onMouseover: (event: MouseEvent) => void;
    /** Mouse out event handler */
    onMouseout: (event: MouseEvent) => void;
};
/** Tooltip control state and bindings. @keywords tooltip control */
export type TooltipControl = TooltipControlBinds & {
    /** Reactive open state of the tooltip */
    open: Ref<boolean>;
    /** Control bindings */
    binds: TooltipControlBinds;
};
/** Component map including the Tooltip component. @keywords tooltip component include */
export type TooltipComponentInclude = {
    /** Tooltip component configuration */
    tooltip?: object;
};
/** Slots for including and configuring the Tooltip component. @keywords tooltip slots include */
export type TooltipSlotsInclude = {
    /** Slot for the tooltip body content */
    tooltip?(): any;
};
/** Props for including and configuring the Tooltip component. @keywords tooltip props include */
export type TooltipPropsInclude<Tooltip extends TooltipProps = TooltipProps> = {
    /** Label text for the tooltip */
    tooltipLabel?: string;
    /** Description text for the tooltip */
    tooltipDescription?: string;
    /** Additional attributes for the Tooltip component */
    tooltipAttrs?: ConstrBind<Tooltip>;
};