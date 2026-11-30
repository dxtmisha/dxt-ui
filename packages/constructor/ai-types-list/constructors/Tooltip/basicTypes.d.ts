// md5:6fc34768c393721eccb7051ac443c091 true
import type { Ref } from 'vue';
import type { ConstrBind } from '@dxtmisha/functional';

/** Tooltip trigger element bindings and event handlers. @keywords tooltip, binds, events */
export type TooltipControlBinds = AriaList & {
    class: string;
    /** Click event handler. @keywords click, handler */
    onClick: () => void;
    /** Mouse over event handler. @keywords mouseover, hover */
    onMouseover: (event: MouseEvent) => void;
    /** Mouse out event handler. @keywords mouseout, leave */
    onMouseout: (event: MouseEvent) => void;
};

/** Tooltip control state and bindings. @keywords tooltip, control, state */
export type TooltipControl = TooltipControlBinds & {
    open: Ref<boolean>;
    binds: TooltipControlBinds;
};

export type TooltipComponentInclude = {
    tooltip?: object;
};

export type TooltipSlotsInclude = {
    /** Slot for the tooltip body content. @keywords slot, tooltip */
    tooltip?(): any;
};

/** Props for including and configuring the Tooltip component. @keywords tooltip, props */
export type TooltipPropsInclude<Tooltip extends TooltipProps = TooltipProps> = {
    tooltipLabel?: string;
    tooltipDescription?: string;
    tooltipAttrs?: ConstrBind<Tooltip>;
};