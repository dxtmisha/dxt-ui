// md5:e97c95a9ae7bdd29ec6c5261aa41ceed true
type MapControlZoomPropsToken = {
    direction?: 'vertical' | 'horizontal';
    disabled?: boolean;
};
/** Basic properties of the MapControlZoom component. @keywords map control zoom basic props */
export type MapControlZoomPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = ButtonPropsInclude<Button> & TextMapControlsPropsInclude & TextZoomInPropsInclude & TextZoomOutPropsInclude & {
    /** Explicit current zoom override; falls back to MapContext. */
    zoom?: number;
    /** Explicit minimum zoom override. */
    minZoom?: number;
    /** Explicit maximum zoom override. */
    maxZoom?: number;
    /** Zoom increment/decrement step. */
    step?: number;
    /** Render numeric zoom readout between buttons. */
    showLevel?: boolean;
    /** Layout direction. */
    direction?: MapControlDirection;
    /** Disabled state. */
    disabled?: boolean;
    /** Custom zoom-in icon. */
    iconZoomIn?: IconValue;
    /** Custom zoom-out icon. */
    iconZoomOut?: IconValue;
};
export type MapControlZoomProps = MapControlZoomPropsBasic & MapControlZoomPropsToken;
/** Default values for MapControlZoom properties. @keywords map control zoom defaults */
export declare const defaultsMapControlZoom: {
    direction: string;
    step: number;
    showLevel: boolean;
    iconZoomIn: string;
    iconZoomOut: string;
};
export {};