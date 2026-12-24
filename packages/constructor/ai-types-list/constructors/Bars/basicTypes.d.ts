// md5:25439a4e1f61ac0e2406ed3a5b4ef330 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Component map for including the Bars component @keywords bars component include */
export type BarsComponentInclude = {
    /** Bars component configuration @keywords bars config */
    bars?: object;
};
/** Available events for Bars @keywords bars events */
export type BarsEmitsInclude = {
    /** Click event for bars @keywords bars click event */
    bars: EventClickEmits['click'];
    /** Simple click event for bars @keywords bars click lite event */
    barsLite: EventClickEmits['clickLite'];
    /** Route navigation of a bar button @keywords bars route navigation */
    barsTo: EventClickEmits['clickTo'];
    /** Back button click event for bars @keywords bars back click event */
    barsBack: EventClickEmits['clickLite'];
};
/** Props used to include and configure the Bars component @keywords bars props include */
export type BarsPropsInclude<Bars extends BarsPropsBasic = BarsPropsBasic> = {
    /** Bars label @keywords bars label */
    barsLabel?: string | number;
    /** Bars description @keywords bars description */
    barsDescription?: string;
    /** Hide back button @keywords bars back hide */
    barsBackHide?: boolean;
    /** Hide bars @keywords bars hide */
    barsHide?: boolean;
    /** List of bar buttons @keywords bars list */
    barsList?: Bars['bars'];
    /** Additional attributes for Bars component @keywords bars attrs */
    barsAttrs?: ConstrBind<Bars>;
};