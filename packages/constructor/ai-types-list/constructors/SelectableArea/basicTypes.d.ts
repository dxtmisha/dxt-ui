// md5:6b2ba806cf34ada2b50874372a9b51b5 true
/** Event parameters for the SelectableArea component. @keywords selectable, area, event */
export interface SelectableAreaEventParameters {
    /** All items within the selectable area. */
    items: HTMLElement[];
    /** Currently selected items. */
    itemsSelected: HTMLElement[];
    /** Values of selected elements. */
    selected: string[];
    /** Value of the last focused element. */
    focus?: string;
}

/** Control properties and event handlers for selectable child elements. @keywords selectable, control, child */
export type SelectableAreaControl = {
    /** Combined CSS class name for child items. */
    className: string;
    /** Combined CSS class for selected child items. */
    classSelection: string;
    /** CSS class for click trigger element. */
    classClick: string;
    /** Handles item click events. */
    onClick: (event: MouseEvent | TouchEvent) => void;
    /** Handles keyboard selection and Escape reset. */
    onKeydown: (event: KeyboardEvent) => void;
    /** Values of currently selected elements. */
    selected: string[];
};

/** CSS class list configuration for SelectableArea. @keywords selectable, classes, styles */
export type SelectableAreaClassesList = {
    /** Class for click trigger element. */
    click: string;
    /** Class for selected element. */
    selected: string;
    /** Class for showing the selection rectangle element. */
    show: string;
    /** Class applied to body to block text selection during selection. */
    body: string;
};