// md5:94ad04aa6f315090f78dc08526e6bb26 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected components required by TimePicker. @keywords TimePicker components includes */
export type TimePickerComponents = ActionsComponentInclude & BarsComponentInclude & ButtonComponentInclude & ClockDialComponentInclude & ClockInputComponentInclude & ClockPeriodComponentInclude;
/** Available events emitted by TimePicker. @keywords TimePicker emits events */
export type TimePickerEmits = ModelEmits<string> & ActionsEmitsInclude & BarsEmitsInclude & TimePickerEmitsInclude;
/** Exposed properties and methods of TimePicker. @keywords TimePicker expose API */
export interface TimePickerExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the committed time. @keywords getValue committed time value */
    getValue(): string | undefined;
    /** Returns the draft time. @keywords getDraftValue draft time value */
    getDraftValue(): string | undefined;
    /** Sets both draft and committed time. @keywords setValue update draft committed time */
    setValue(value?: string): void;
    /** Clears the draft only; setValue() clears the committed time. @keywords clear reset draft */
    clear(): void;
    /** Commits the draft and emits confirm. @keywords confirm commit draft */
    confirm(): void;
    /** Reverts the draft and emits cancel. @keywords cancel revert draft */
    cancel(): void;
    /** Sets the interaction mode. @keywords setMode mode interaction */
    setMode(mode: TimePickerMode): void;
    /** Toggles between dial and input modes. @keywords toggleMode switch dial input */
    toggleMode(): void;
    /** Sets the edited time unit. @keywords setView view unit time */
    setView(view: TimePickerView): void;
}
/** Available slots for TimePicker. @keywords TimePicker slots */
export interface TimePickerSlots {
    /** Custom header content. @keywords header slot title value */
    header?(props: {
        title: string;
        value: string | undefined;
    }): any;
    /** Custom footer replacing default action buttons. @keywords footer slot confirm cancel isValid */
    footer?(props: {
        confirm: () => void;
        cancel: () => void;
        isValid: boolean;
    }): any;
}
/** CSS class names for TimePicker sub-elements. @keywords classes subclasses styles */
export type TimePickerClasses = {
    /** Root element classes. @keywords main root classes */
    main: ConstrClass;
    bars: string;
    header: string;
    headerInfo: string;
    headerTitle: string;
    headerValue: string;
    headerPlaceholder: string;
    headerAction: string;
    content: string;
    selector: string;
    clockInput: string;
    period: string;
    dial: string;
    actions: string;
};