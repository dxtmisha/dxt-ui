// md5:475528d6edd0b09d91ed83c4dbbc8a02 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Provider-independent interactive map rendered into a DOM element with camera, markers, overlays, events and cleanup. @keywords map view abstract provider container camera markers overlays */
export declare abstract class MapViewAbstract<MapInstance, Marker extends MapMarkerAbstract<MapInstance, unknown>> {
    /** Creates the map view bound to a container element, view options and error reporter. @keywords map constructor init container options errorCenter */
    constructor(element?: HTMLElement | undefined, options?: MapViewOptions, errorCenter?: ErrorCenterInstance);
    /** Checks whether the map is rendered and ready for operations. @keywords map ready state isReady */
    isReady(): boolean;
    /** Returns the visible bounding box when the provider supports it. @keywords map bounds viewport visible area */
    getBounds(): MapBounds | undefined;
    /** Returns the current center coordinates. @keywords map center coordinates position */
    getCenter(): MapCoordinates | undefined;
    /** Returns the container DOM element. @keywords map element container dom */
    getElement(): HTMLElement | undefined;
    /** Returns the main center marker if created. @keywords map main marker center */
    getMainMarker(): Marker | undefined;
    /** Returns the native provider map instance. @keywords map native provider instance */
    getMap(): MapInstance | undefined;
    /** Returns the current base map layer type. @keywords map type base layer */
    getMapType(): MapType;
    /** Returns a marker by identifier. @keywords map marker get id */
    getMarker(id: string): Marker | undefined;
    /** Returns all markers currently attached to the map. @keywords map markers list all */
    getMarkers(): Marker[];
    /** Returns the current zoom level as preset or numeric value. @keywords map zoom level get */
    getZoom(): MapZoom;
    /** Returns the current numeric zoom level. @keywords map zoom numeric level get */
    getZoomNumber(): number;
    /** Sets the map center and moves the main marker. @keywords map center set move */
    setCenter(center: MapCoordinates): this;
    /** Moves the map into another container element and re-renders it. @keywords map element move container re-render */
    setElement(element?: HTMLElement): Promise<void>;
    /** Changes the base map layer type. @keywords map type set layer base */
    setMapType(mapType: MapType): this;
    /** Changes the zoom level using a preset or numeric value. @keywords map zoom set level */
    setZoom(zoom: MapZoom): this;
    /** Draws a circle overlay on the map. @keywords map circle overlay add draw */
    addCircle(center: MapCoordinates, radiusMeters: number, options?: MapCircleOptions): MapOverlayHandle | undefined;
    /** Adds a marker to the map and resolves its identifier. @keywords map marker add create */
    addMarker(position: MapCoordinates, options?: MapMarkerOptions): Promise<string | undefined>;
    /** Draws a polygon overlay on the map. @keywords map polygon overlay add draw */
    addPolygon(points: readonly MapCoordinates[], options?: MapPolygonOptions): MapOverlayHandle | undefined;
    /** Draws a polyline overlay on the map. @keywords map polyline overlay add draw line */
    addPolyline(points: readonly MapCoordinates[], options?: MapPolylineOptions): MapOverlayHandle | undefined;
    /** Removes a circle overlay by identifier. @keywords map circle remove delete */
    removeCircle(id: string): this;
    /** Removes a marker by identifier and clears the main marker reference when matched. @keywords map marker remove delete */
    removeMarker(id: string): this;
    /** Removes a polygon overlay by identifier. @keywords map polygon remove delete */
    removePolygon(id: string): this;
    /** Removes a polyline overlay by identifier. @keywords map polyline remove delete */
    removePolyline(id: string): this;
    /** Updates the position or draggable state of an existing marker. @keywords map marker update position draggable */
    updateMarker(id: string, changes: {
        readonly position?: MapCoordinates;
        readonly draggable?: boolean;
    }): this;
    /** Removes all circles from the map. @keywords map circles clear remove all */
    clearCircles(): this;
    /** Removes all markers, optionally including the main marker. @keywords map markers clear remove all */
    clearMarkers(includeMain?: boolean): this;
    /** Removes all polygons from the map. @keywords map polygons clear remove all */
    clearPolygons(): this;
    /** Removes all polylines from the map. @keywords map polylines clear remove all */
    clearPolylines(): this;
    /** Destroys the map instance, all markers, overlays and native event subscriptions. @keywords map destroy dispose cleanup */
    destroy(): this;
    /** Adjusts the viewport to enclose a bounding box or list of coordinates. @keywords map fit bounds viewport padding */
    fitBounds(target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number): this;
    /** Adjusts the viewport to show all markers currently placed on the map. @keywords map fit markers viewport padding */
    fitMarkers(padding?: MapPadding | number): this;
    /** Smoothly flies the camera to a new center with optional zoom. @keywords map flyTo camera animate center zoom */
    flyTo(center: MapCoordinates, zoom?: MapZoom): this;
    /** Subscribes to clicks on the map canvas and returns an unsubscribe function. @keywords map click event subscribe listener */
    onClick(listener: (event: MapClickEvent) => void): () => void;
    /** Subscribes to viewport movement completion and returns an unsubscribe function. @keywords map move end event viewport subscribe */
    onMoveEnd(listener: (state: MapViewportState) => void): () => void;
    /** Subscribes to zoom level changes and returns an unsubscribe function. @keywords map zoom change event subscribe */
    onZoomChange(listener: (zoom: number) => void): () => void;
    /** Smoothly pans the map to the given center coordinates. @keywords map panTo pan animate center */
    panTo(center: MapCoordinates): this;
    /** Creates the map inside the container element; safe to call repeatedly, errors go to ErrorCenter, check `isReady()`. @keywords map render create init mount */
    render(): Promise<void>;
    /** Notifies the provider map that its container dimensions changed. @keywords map resize relayout container */
    resize(): this;
    /** Increases the zoom level by the given step respecting configured maxZoom. @keywords map zoomIn increase step */
    zoomIn(step?: number): this;
    /** Decreases the zoom level by the given step respecting configured minZoom. @keywords map zoomOut decrease step */
    zoomOut(step?: number): this;
}