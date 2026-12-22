// md5:a87705f49dcdc1b421d1832ffa2de3b7 true
import type { ConstrBind } from '@dxtmisha/functional';

export type ActionsComponentInclude = {
    actions?: object;
};

export type ActionsEmitsInclude = {
    actions: EventClickEmits['click'];
    actionsLite: EventClickEmits['clickLite'];
};

/** Props for including and configuring Actions. @keywords actions props include */
export type ActionsPropsInclude<Actions extends ActionsPropsBasic = ActionsPropsBasic> = {
    actionsHide?: boolean;
    actionsList?: Actions['list'];
    actionsSecondary?: Actions['listSecondary'];
    actionsAttrs?: ConstrBind<Actions>;
};