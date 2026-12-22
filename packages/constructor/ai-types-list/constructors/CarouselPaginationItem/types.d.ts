// md5:d0bfbc74093e89f6b13946cf81e757c8 true
export type CarouselPaginationItemComponents = {};
export type CarouselPaginationItemEmits = CarouselPaginationItemEmitsInclude;
export interface CarouselPaginationItemExpose extends EventClickExpose, ConstrExpose<HTMLButtonElement, object> {
    /** Checks whether the item is currently selected. @keywords isSelected selected state */
    isSelected(): boolean;
}
export interface CarouselPaginationItemSlots {
    /** Default slot for custom pagination item content. @keywords slot default content */
    default?(props: CarouselPaginationItemSlotDefault): any;
}
export type CarouselPaginationItemClasses = {
    /** Root element classes. @keywords classes root */
    main: ConstrClass;
};