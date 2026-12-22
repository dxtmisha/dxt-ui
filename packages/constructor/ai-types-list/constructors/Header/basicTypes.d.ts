// md5:fd67409bc96b325a028954b62da28c5f true
export type HeaderComponentInclude = {
    header?: object;
};
/** Type for including Header properties. @keywords HeaderPropsInclude header props */
export type HeaderPropsInclude<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = LabelProps & CaptionProps & IconPropsInclude<Icon> & {
    /** HTML tag for the header section. @keywords tagHeader */
    tagHeader?: string;
    /** Attributes for Header. @keywords headerAttrs */
    headerAttrs?: ConstrBind<Header>;
};
/** Type for including Header slots. @keywords HeaderSlotsInclude header slots */
export interface HeaderSlotsInclude extends LabelAlternativeSlots, CaptionSlots {
    /** Slot for trailing content. @keywords trailing */
    trailing?(props?: Record<string, unknown>): any;
}