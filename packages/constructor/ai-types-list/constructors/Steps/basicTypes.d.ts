// md5:8e358a8e89157cbf04b3f79330f3b309 true
/** Lifecycle status of a step. @keywords steps status wait process finish error */
export type StepsStatus = 'wait' | 'process' | 'finish' | 'error';
/** Orientation of the Steps component. @keywords steps direction horizontal vertical */
export type StepsDirection = 'horizontal' | 'vertical';
/** Configuration of a single step. @keywords steps item label description caption icon status disabled */
export type StepsItem<Icon extends IconPropsBasic = IconPropsBasic> = {
    /** Optional stable identifier. @keywords value id */
    value?: string | number;
    /** Step title. @keywords label title */
    label: string;
    /** Optional detailed description. @keywords description */
    description?: string;
    /** Optional short caption. @keywords caption */
    caption?: string;
    /** Custom icon displayed in the indicator. @keywords icon indicator */
    icon?: IconValue<Icon>;
    /** Explicit status override. @keywords status override */
    status?: StepsStatus;
    /** Disables interaction with this step. @keywords disabled */
    disabled?: boolean;
};
/** Payload emitted by Steps events. @keywords steps event payload index item status */
export type StepsEventData = {
    /** Zero-based step index. @keywords index */
    index: number;
    /** Step item configuration. @keywords item */
    item: StepsItem;
    /** Effective status of the step. @keywords status */
    status: StepsStatus;
};
/** Context passed to Steps slots. @keywords steps slot context index item status active completed disabled clickable select */
export type StepsSlotData = {
    /** Zero-based step index. @keywords index */
    index: number;
    /** Step item configuration. @keywords item */
    item: StepsItem;
    /** Effective status of the step. @keywords status */
    status: StepsStatus;
    /** Whether this step is the current active step. @keywords active current */
    active: boolean;
    /** Whether this step is finished. @keywords completed finish */
    completed: boolean;
    /** Whether this step is disabled. @keywords disabled */
    disabled: boolean;
    /** Whether clicking this step is allowed. @keywords clickable */
    clickable: boolean;
    /** Navigates to this step. @keywords select navigate */
    select: () => void;
};
/** Component map for including the Steps component. @keywords steps component include */
export type StepsComponentInclude = {
    /** Steps component configuration. @keywords steps config */
    steps?: object;
};
/** Props used to configure an embedded Steps. @keywords steps props include attrs */
export type StepsPropsInclude<Steps extends StepsPropsBasic = StepsPropsBasic> = {
    /** Additional attributes for Steps. @keywords steps attrs attributes */
    stepsAttrs?: ConstrBind<Steps>;
};