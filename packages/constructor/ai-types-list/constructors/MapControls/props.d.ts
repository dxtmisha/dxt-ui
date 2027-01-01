// md5:afc506374efd92b01e92c211a0006ec6 true
/** MapControls design token properties. @keywords map controls tokens position direction disabled */
type MapControlsPropsToken = {
    position?: 'topStart' | 'topEnd' | 'bottomStart' | 'bottomEnd';
    direction?: 'vertical' | 'horizontal';
    disabled?: boolean;
};
/** Basic properties of the MapControls component. @keywords map controls basic props layout position direction */
export type MapControlsPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, MapControlZoom extends MapControlZoomPropsBasic = MapControlZoomPropsBasic, MapControlGeolocation extends MapControlGeolocationPropsBasic = MapControlGeolocationPropsBasic, MapControlMapType extends MapControlMapTypePropsBasic = MapControlMapTypePropsBasic, MapControlScale extends MapControlScalePropsBasic = MapControlScalePropsBasic> = ButtonPropsInclude<Button> & MapControlZoomPropsInclude<MapControlZoom> & MapControlGeolocationPropsInclude<MapControlGeolocation> & MapControlMapTypePropsInclude<MapControlMapType> & MapControlScalePropsInclude<MapControlScale> & TextMapControlsPropsInclude & TextMapFitMarkersPropsInclude & TextMapFullscreenPropsInclude & TextMapFullscreenExitPropsInclude & {
    /** Corner anchor position inside Map. @keywords position corner anchor placement */
    position?: MapControlPosition;
    /** Flex layout direction of controls. @keywords direction layout flex orientation */
    direction?: MapControlDirection;
    /** Disabled state. @keywords disabled state */
    disabled?: boolean;
    /** Auto-render zoom in/out control. @keywords showZoom zoom control auto */
    showZoom?: boolean;
    /** Auto-render geolocation control. @keywords showGeolocation geolocation control auto */
    showGeolocation?: boolean;
    /** Auto-render map type switcher control. @keywords showMapType map type switcher auto */
    showMapType?: boolean;
    /** Auto-render geodesic scale bar control. @keywords showScale scale bar geodesic auto */
    showScale?: boolean;
    /** Auto-render fullscreen toggle button. @keywords showFullscreen fullscreen toggle auto */
    showFullscreen?: boolean;
    /** Auto-render fit-all-markers button. @keywords showFitMarkers fit markers auto */
    showFitMarkers?: boolean;
    /** Custom icon for fullscreen button. @keywords iconFullscreen icon fullscreen enter */
    iconFullscreen?: IconValue;
    /** Custom icon for exit fullscreen button. @keywords iconFullscreenExit icon fullscreen exit */
    iconFullscreenExit?: IconValue;
    /** Custom icon for fit-all-markers button. @keywords iconFitMarkers icon fit markers */
    iconFitMarkers?: IconValue;
};
/** Type describing incoming properties. @keywords map controls incoming props */
export type MapControlsProps = MapControlsPropsBasic & MapControlsPropsToken;
/** Default values for MapControls properties. @keywords map controls defaults */
export declare const defaultsMapControls: {
    position: string;
    direction: string;
    showZoom: boolean;
    showGeolocation: boolean;
    showMapType: boolean;
    showScale: boolean;
    showFullscreen: boolean;
    showFitMarkers: boolean;
    iconFullscreen: string;
    iconFullscreenExit: string;
    iconFitMarkers: string;
};