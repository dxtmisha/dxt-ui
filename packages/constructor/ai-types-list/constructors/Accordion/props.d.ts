// md5:3f06f42d82870c87b23b32a12e4ba1e3 true
type AccordionPropsToken = {
    divider?: boolean;
};
/** Base properties for Accordion combining label, description, icon, motion, and open-state contracts. @keywords accordion props base expand */
export type AccordionPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic, MotionTransform extends MotionTransformPropsBasic = MotionTransformPropsBasic> = LabelProps & DescriptionProps & IconLitePropsInclude<Icon> & MotionTransformPropsInclude<MotionTransform> & ModelPropsOpen & {
    /** Dropdown indicator icon. @keywords accordion icon arrow */
    iconArrowDown?: IconValue<Icon>;
    /** Additional attributes for the header cell component. @keywords accordion cell attrs */
    cellAttrs?: ConstrBind<Cell>;
    /** Group identifier for mutually exclusive auto-closing. @keywords accordion group exclusive */
    group?: string;
};
/** Incoming Accordion properties including token options. @keywords accordion props */
export type AccordionProps = AccordionPropsBasic & AccordionPropsToken;
/** Default values for Accordion properties. @keywords accordion defaults */
export declare const defaultsAccordion: {
    divider: boolean;
    clickOpen: boolean;
    autoClose: boolean;
};