// md5:908f7bb3d022907a81d8500a788464a5 true
/** CSS class names for draggable elements and states. @keywords draggable classes */
export type DraggableWrapperClassesList = {
    /** Blocking text selection class. */
    blockSelection: string;
    /** Spacer element visibility class. */
    squareShow: string;
    /** Active dragged element class. */
    active: string;
    /** Returning element animation/position class. */
    return: string;
    /** Selected elements class. */
    selected: string;
    /** Additional selected elements class. */
    selection: string;
    /** Overflow selected elements class. */
    selectionMore: string;
    /** Drag trigger element class. */
    click: string;
    /** Drop target area class. */
    drop: string;
    /** Active drop target area class. */
    dropActive: string;
    /** Position-defining element class. */
    position: string;
};
/** Child element control class names. @keywords control classes */
export type DraggableWrapperControl = {
    /** Combined CSS class for child items. */
    className: string;
    /** Drag trigger element class. */
    classClick: string;
    /** Drop target area class. */
    classDrop: string;
    /** Standard draggable item class. */
    classPosition: string;
    /** Selected draggable item class. */
    classSelected: string;
};
/** DraggableWrapper drag-and-drop event parameters. @keywords drag event parameters */
export interface DraggableWrapperEventParameters {
    /** Active draggable element. */
    active: HTMLElement;
    /** Selected elements stack. */
    selection?: HTMLElement[];
    /** Target drop element. */
    to?: HTMLElement;
    /** Array containing active and destination values: [activeValue, toValue]. */
    value: (string | undefined)[];
    /** Value of the active element. */
    valueActive?: string;
    /** Array of selected element values. */
    valueSelection: (string | undefined)[];
    /** Value of the target element. */
    valueTo?: string;
    /** DOM layout insertion direction flag. */
    before?: boolean;
}