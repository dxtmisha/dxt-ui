// md5:2f935812eee0d118657989756481e58b true
import type { ConstrBind } from '@dxtmisha/functional';

export type ActionsComponentInclude = {
    actions?: object;
};

export type ActionsEmitsInclude = {
    actions: EventClickEmits['click'];
    actionsLite: EventClickEmits['clickLite'];
};

/** Props for embedding and configuring the Actions component. @keywords actions, props, include */
export type ActionsPropsInclude<Actions extends ActionsPropsBasic = ActionsPropsBasic> = {
    actionsHide?: boolean;
    actionsList?: ConstrBind<Actions['list']>;
    actionsSecondary?: ConstrBind<Actions['listSecondary']>;
    actionsAttrs?: ConstrBind<Actions>;
};