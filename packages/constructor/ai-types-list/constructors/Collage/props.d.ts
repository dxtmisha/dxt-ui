// md5:ceda911cd8ad19b5f392c6415ad1ab88 true
import type { ListRecord, ListSelectedList } from '@dxtmiha/functional';
/** Token-generated layout properties. @keywords collage columns variant layout tokens */
type CollagePropsToken = {
    columns?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
    variant?: 'standard' | 'quilted' | 'woven' | 'masonryHorizontal' | 'masonryVertical';
};
/** Base incoming props for Collage. @keywords collage props images selected */
export type CollagePropsBasic<CollageItem extends CollageItemPropsBasic = CollageItemPropsBasic> = CollageItemPropsInclude<CollageItem> & ModelPropsSelected<ListSelectedList> & {
    /** Collage image items. @keywords images list */
    images?: ListRecord<CollageItem>;
    /** Selected item identifiers. @keywords selected ids */
    selected?: ListSelectedList;
    /** Data key for item value. @keywords keyValue value key */
    keyValue?: string;
    /** Data key for item label. @keywords keyLabel label key */
    keyLabel?: string;
    /** Base cell size. @keywords cellSize size */
    cellSize?: string | number;
    /** Enable control mode. @keywords control mode */
    control?: boolean;
};
export type CollageProps = CollagePropsBasic & CollagePropsToken;
/** Default Collage property values. @keywords collage defaults */
export declare const defaultsCollage: {
    columns: string;
    variant: string;
    modelSelected: undefined;
    selected: undefined;
};