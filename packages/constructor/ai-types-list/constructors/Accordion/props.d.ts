// md5:dc3f0dd0f82a855c642fb7b4e0044a83 true
import type { ConstrBind } from '@dxtmisha/functional';
type AccordionPropsToken = {
    divider?: boolean;
};
/** Base properties for Accordion. @keywords accordion props base */
export type AccordionPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic, MotionTransform extends MotionTransformPropsBasic = MotionTransformPropsBasic> = LabelProps & DescriptionProps & IconLitePropsInclude<Icon> & MotionTransformPropsInclude<MotionTransform> & ModelPropsOpen & SchemaPropsInclude & {
    /** Dropdown indicator icon. @keywords accordion icon arrow down */
    iconArrowDown?: IconValue<Icon>;
    /** Additional attributes for the header cell. @keywords accordion cell attrs header */
    cellAttrs?: ConstrBind<Cell>;
    /** Header heading level for assistive technologies. @keywords accordion heading level accessibility */
    headingLevel?: MotionTransformHeadingLevel;
    /** Group ID for mutually exclusive auto-closing. @keywords accordion group auto close */
    group?: string;
};
export type AccordionProps = AccordionPropsBasic & AccordionPropsToken;
/** Default values for Accordion properties. @keywords accordion defaults */
export declare const defaultsAccordion: {
    divider: boolean;
    clickOpen: boolean;
    autoClose: boolean;
};