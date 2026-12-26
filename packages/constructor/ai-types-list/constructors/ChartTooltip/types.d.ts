// md5:41730c727e7a450cb70f306c2de5b0cc true
import type { ConstrClass } from '@dxtmiga/functional';
/** Components to connect for ChartTooltip. @keywords chart tooltip components connect */
export type ChartTooltipComponents = {};
/** Available ChartTooltip events. @keywords chart tooltip events */
export type ChartTooltipEmits = {};
/** ChartTooltip exposed API. @keywords chart tooltip expose api */
export interface ChartTooltipExpose {}
/** ChartTooltip slots contract. @keywords chart tooltip slots */
export interface ChartTooltipSlots {
    /** Custom slot replacing the full tooltip body. @keywords chart tooltip slot body default */
    default?(props: { items: readonly ChartTooltipItem[]; }): any;
    /** Custom slot for a single tooltip item. @keywords chart tooltip slot item */
    item?(props: ChartTooltipItemSlotProps): any;
}
/** ChartTooltip CSS class map. @keywords chart tooltip classes styles */
export type ChartTooltipClasses = {
    /** Root element class. @keywords chart tooltip root main class */
    main: ConstrClass;
    /** Tooltip body class. @keywords chart tooltip body class */
    body: string;
    /** Tooltip item class. @keywords chart tooltip item class */
    item: string;
    /** Tooltip point class. @keywords chart tooltip point class */
    point: string;
    /** Tooltip label class. @keywords chart tooltip label class */
    label: string;
};