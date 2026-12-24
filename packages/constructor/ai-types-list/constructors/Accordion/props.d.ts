// md5:7a9dd8cca7bf83f734489c60da1cf576 true
import type { ConstrBind } from '@dxtmisha/functional';
type AccordionPropsToken = {
    divider?: boolean;
};
/** Base properties for Accordion. @keywords accordion props base */
export type AccordionPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic, MotionTransform extends MotionTransformPropsBasic = MotionTransformPropsBasic> = LabelProps & DescriptionProps & IconLitePropsInclude<Icon> & MotionTransformPropsInclude<MotionTransform> & ModelPropsOpen & {
    /** Icon for dropdown indicator. @keywords icon arrow down */
    iconArrowDown?: IconValue<Icon>;
    /** Additional attributes for header cell component. @keywords cell attributes */
    cellAttrs?: ConstrBind<Cell>;
    /** Heading level of header for assistive technologies; match page outline. @keywords heading level accessibility */
    headingLevel?: MotionTransformHeadingLevel;
    /** Group identifier for mutually exclusive auto-closing. @keywords group auto close */
    group?: string;
};
export type AccordionProps = AccordionPropsBasic & AccordionPropsToken;
/** Default values for Accordion properties. @keywords accordion defaults */
export declare const defaultsAccordion: {
    divider: boolean;
    clickOpen: boolean;
    autoClose: boolean;
};