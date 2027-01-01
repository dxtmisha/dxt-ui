// md5:50a040a9f0647b8b86bd8168a3fa6363 true
/** Component map for embedding InputTime. @keywords inputTime component map include */
export type InputTimeComponentInclude = {
    /** InputTime component configuration. */
    inputTime?: object;
};
/** Events forwarded by InputTimeInclude. @keywords inputTime emits events include */
export type InputTimeEmitsInclude = {
    /** Fired when time selection is confirmed. */
    confirm: [
        value: string | undefined
    ];
    /** Fired when time selection is cancelled. */
    cancel: [
    ];
};
/** Exposed API returned by InputTimeInclude. @keywords inputTime expose include */
export interface InputTimeExposeInclude extends InputTimeExpose {
    /** Returns the underlying InputTime component instance. @keywords inputTime element instance */
    getInputTimeElement(): ConstrBind<InputTimeExpose> | undefined;
}
/** Shared parent properties forwarded to an embedded InputTime component. @keywords inputTime props include */
export type InputTimePropsInclude<InputTime extends InputTimeProps = InputTimeProps> = {
    /** Additional attributes forwarded to InputTime. */
    inputTimeAttrs?: ConstrBind<InputTime>;
};