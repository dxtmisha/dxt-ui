// md5:6e3098afaccccee55f03867cf276ab40 true
import type { ListRecord, ListSelectedList } from '@dxtmisha/functional';

export type CollagePropsToken = {
    columns?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
    variant?: 'standard' | 'quilted' | 'woven' | 'masonryHorizontal' | 'masonryVertical';
};

/** Base properties for the collage component. @keywords collage, layout, grid */
export type CollagePropsBasic<CollageItem extends CollageItemPropsBasic = CollageItemPropsBasic> = CollageItemPropsInclude<CollageItem> & ModelPropsSelected<ListSelectedList> & {
    /** List of collage images. */
    images?: ListRecord<CollageItem>;
    /** List of selected item identifiers. */
    selected?: ListSelectedList;
    /** Key for the item value in data object. */
    keyValue?: string;
    /** Key for the item label in data object. */
    keyLabel?: string;
    /** Base cell size. */
    cellSize?: string | number;
    /** Whether to enable control mode. */
    control?: boolean;
};

export type CollageProps = CollagePropsBasic & CollagePropsToken;

/** Default property values for collage. @keywords collage, defaults */
export declare const defaultsCollage: {
    columns: string;
    variant: string;
    modelSelected: undefined;
    selected: undefined;
};