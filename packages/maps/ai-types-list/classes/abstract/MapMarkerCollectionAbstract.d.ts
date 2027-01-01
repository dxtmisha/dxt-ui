// md5:f1c76365e6a109758ec886b67d8fa8dc true
/**
 * Collection of all markers attached to a single map, keyed by stable string identifiers.
 * Guards against race conditions when `remove()` or `reset()` is called while a marker is still being created.
 * @keywords map markers collection registry keyed ids
 */
export declare abstract class MapMarkerCollectionAbstract<MapInstance, Item extends MapMarkerAbstract<MapInstance, unknown>> {
    /** Creates a collection bound to the given provider map instance. @keywords constructor map instance */
    constructor(map: MapInstance);
    /** Checks whether a marker with the given identifier exists. @keywords has exists contains marker id */
    has(id: string): boolean;
    /** Returns a marker by identifier, or undefined if absent. @keywords get find marker id lookup */
    get(id: string): Item | undefined;
    /** Returns all markers in insertion order. @keywords getAll list all markers */
    getAll(): Item[];
    /** Returns positions of all markers currently in the collection. @keywords positions coordinates all markers */
    getPositions(): MapCoordinates[];
    /** Returns the total number of markers. @keywords size count length markers */
    getSize(): number;
    /**
     * Adds a marker to the map, replacing an existing marker when the same explicit `options.id` is provided.
     * @note Resolves with the created marker identifier, or undefined if none was created.
     * @keywords add create marker async replace id
     */
    add(position: MapCoordinates, options?: MapMarkerOptions): Promise<string | undefined>;
    /** Removes a marker by identifier, cancelling it even if creation is still pending. @keywords remove delete marker cancel pending */
    remove(id: string): this;
    /** Removes all markers, including pending ones, from the collection and the map. @keywords reset clear remove all markers */
    reset(): this;
}