// md5:853202f0823ec2000003002d35fafbff true
/** Semantic status variant of a Timeline entry. @keywords timeline status variant state */
export type TimelineStatus = 'default' | 'active' | 'success' | 'warning' | 'error' | 'muted';
/** Single entry rendered in the Timeline list. @keywords timeline item entry record */
export type TimelineItem = {
    /** Stable identifier of the entry. @keywords timeline item id key */
    id?: string | number;
    /** Main title text. @keywords timeline item label title */
    label: string;
    /** Optional detailed description. @keywords timeline item description text */
    description?: string;
    /** Optional timestamp string. @keywords timeline item timestamp date time */
    timestamp?: string;
    /** Optional short caption. @keywords timeline item caption note */
    caption?: string;
    /** Custom icon rendered inside the timeline node. @keywords timeline item icon node */
    icon?: IconValue;
    /** Semantic status of the node. @keywords timeline item status state */
    status?: TimelineStatus;
    /** Marks the entry as the current active step. @keywords timeline item active current step */
    active?: boolean;
};
/** Slot payload passed to Timeline slots. @keywords timeline slot data payload context */
export type TimelineSlotData = {
    /** Zero-based index in rendered order. @keywords timeline slot index position */
    index: number;
    /** Current timeline entry. @keywords timeline slot item entry */
    item: TimelineItem;
    /** Effective resolved status. @keywords timeline slot status state */
    status: TimelineStatus;
    /** Whether the entry is active. @keywords timeline slot active flag */
    active: boolean;
    /** Whether the entry is the final visible one. @keywords timeline slot last final */
    isLast: boolean;
};
/** Component map for including the Timeline component. @keywords timeline component include map */
export type TimelineComponentInclude = {
    /** Timeline component configuration. @keywords timeline component config */
    timeline?: object;
};
/** Props for configuring an embedded Timeline. @keywords timeline props include attrs bind */
export type TimelinePropsInclude<Timeline extends TimelinePropsBasic = TimelinePropsBasic> = {
    /** Additional attributes passed to Timeline. @keywords timeline attrs bind props */
    timelineAttrs?: ConstrBind<Timeline>;
};