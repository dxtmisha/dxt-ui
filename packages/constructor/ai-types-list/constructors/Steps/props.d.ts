// md5:d4a65218d072af2bed765e6bdab94523 true
import type { ConstrBind } from '@dxtmisha/functional';
type StepsPropsToken = {
    direction?: 'horizontal' | 'vertical';
    labelPlacement?: 'horizontal' | 'vertical';
    clickable?: boolean;
    dot?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties of the Steps component @keywords Steps component props basic */
export type StepsPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = AriaLabelPropsInclude & EnabledProps & ModelProps<number, number> & SkeletonPropsInclude & TextCompletedPropsInclude & TextErrorPropsInclude & TextNavigationPropsInclude & {
    /** Zero-based active step index @keywords value current step index */
    value?: number;
    /** Steps configuration list @keywords items steps list */
    items?: readonly StepsItem<Icon>[];
    /** Status override for the active step @keywords status active step override */
    status?: StepsStatus;
    /** Allow clicking only already reached steps (index <= current) @keywords linear reached steps clickable */
    linear?: boolean;
    /** Icon displayed for finished steps @keywords icon finish completed step icon */
    iconFinish?: IconValue<Icon>;
    /** Icon displayed for error steps @keywords icon error failed step icon */
    iconError?: IconValue<Icon>;
    /** Additional attributes for embedded Icon components @keywords icon attrs attributes */
    iconAttrs?: ConstrBind<Icon>;
};
/** Incoming properties type @keywords Steps props */
export type StepsProps = StepsPropsBasic & StepsPropsToken;
/** Default property values for Steps @keywords defaults steps default values */
export declare const defaultsSteps: {
    direction: string;
    labelPlacement: string;
    value: number;
    iconFinish: string;
    iconError: string;
};