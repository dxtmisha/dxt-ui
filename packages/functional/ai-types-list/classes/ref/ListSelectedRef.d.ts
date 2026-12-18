// md5:d5a796ed8c5ee1271904c427aad13e05 true
/** Indexes reactive selections for repeated membership checks with numeric equivalence. @keywords selection, index, reactive, membership */
export declare class ListSelectedRef {
    /** Creates a lazy selection index from a selection source. @keywords constructor, lazy, selection, index */
    constructor(selected: RefOrNormalOrFunction<ListSelectedList | undefined>);
    /** Checks whether an item is selected using isSelected comparison rules. @keywords has, membership, isSelected, check */
    has(value: ListSelectedItem): boolean;
}