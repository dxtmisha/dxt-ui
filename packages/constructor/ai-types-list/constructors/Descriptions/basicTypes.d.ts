// md5:9a301842ac8c728d252963a00d16d4c4 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Single key-value entry rendered by Descriptions. @keywords descriptions item entry key label value span copyable hide */
export type DescriptionsItem = {
    key?: string | number;
    label: string;
    value?: string | number;
    span?: number;
    copyable?: boolean;
    hide?: boolean;
};
/** Slot payload passed to Descriptions item slots. @keywords descriptions slot data item index copied copy */
export type DescriptionsSlotData = {
    item: DescriptionsItem;
    index: number;
    copied: boolean;
    copy: () => Promise<void>;
};
export type DescriptionsComponentInclude = {
    descriptions?: object;
};
/** Props for embedding a Descriptions component via attrs binding. @keywords descriptions props include attrs bind */
export type DescriptionsPropsInclude<Descriptions extends DescriptionsPropsBasic = DescriptionsPropsBasic> = {
    descriptionsAttrs?: ConstrBind<Descriptions>;
};