// md5:3ffa780698a84d299d2b9c5e6c5b9478 true
/** Single marker on a map; native provider marker is created lazily and synced on updates. @keywords map marker popup drag position */
export declare abstract class MapMarkerAbstract<MapInstance, NativeMarker> {
    /** Creates a marker bound to a map instance. @keywords constructor init */
    constructor(id: string, map: MapInstance, position: MapCoordinates, options?: MapMarkerOptions);
    /** Checks whether the native marker is currently created on the map. @keywords native created state */
    isCreated(): boolean;
    /** Returns the marker identifier. @keywords id identifier */
    getId(): string;
    /** Returns the native provider marker instance, if created. @keywords native marker instance */
    getNativeMarker(): NativeMarker | undefined;
    /** Returns a snapshot of marker options. @keywords options snapshot */
    getOptions(): MapMarkerOptions;
    /** Returns the current marker position. @keywords position coordinates */
    getPosition(): MapCoordinates;
    /** Enables or disables dragging for the marker. @keywords draggable drag toggle */
    setDraggable(draggable: boolean): this;
    /** Moves the marker to a new position. @keywords move position set */
    setPosition(position: MapCoordinates): this;
    /** Removes the marker from the map, even if creation is still pending. @keywords remove delete destroy */
    remove(): this;
    /** Closes the marker popup or info window if open. @keywords close popup info window */
    closePopup(): this;
    /** Creates the native provider marker once. @keywords create native lazy */
    create(): Promise<NativeMarker | undefined>;
    /** Subscribes to marker clicks. @keywords click event listener subscribe */
    onClick(listener: () => void): () => void;
    /** Subscribes to marker drag end events. @keywords drag end event listener subscribe */
    onDragEnd(listener: (coordinates: MapCoordinates) => void): () => void;
    /** Opens the marker popup or info window if available. @keywords open popup info window */
    openPopup(): this;
}