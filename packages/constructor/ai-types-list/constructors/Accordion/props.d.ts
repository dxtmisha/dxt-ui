// md5:5c6c64cd522035dbc23320cb0519bf0c true
import type { ConstrBind } from '@dxtmisha/functional';

export type AccordionPropsToken = {
    divider?: boolean;
};

/** Base properties for the Accordion component. @keywords accordion, props, basic */
export type AccordionPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic, MotionTransform extends MotionTransformPropsBasic = MotionTransformPropsBasic> = LabelProps & DescriptionProps & IconLitePropsInclude<Icon> & MotionTransformPropsInclude<MotionTransform> & ModelPropsOpen & {
    /** Icon for the dropdown indicator. */
    iconArrowDown?: IconValue<Icon>;
    /** Additional attributes for the header cell component. */
    cellAttrs?: ConstrBind<Cell>;
};

export type AccordionProps = AccordionPropsBasic & AccordionPropsToken;

/** Default values for Accordion properties. @keywords accordion, defaults */
export declare const defaultsAccordion: {
    divider: boolean;
    clickOpen: boolean;
    autoClose: boolean;
};