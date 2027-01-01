// md5:d8ffc381d2af01e46878d3d7200f481a true
/** Component map for including the Tag component. */
export type TagComponentInclude = {
    /** Tag component configuration. */
    tag?: object;
};
/** Props used to configure an embedded Tag. */
export type TagPropsInclude<Tag extends TagPropsBasic = TagPropsBasic> = {
    /** Additional attributes for Tag. */
    tagAttrs?: ConstrBind<Tag>;
};