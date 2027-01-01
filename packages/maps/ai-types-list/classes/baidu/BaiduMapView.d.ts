// md5:27bce5eacc5a67cfe2fd3f5ddf3d976d true
/**
 * Interactive Baidu Maps (百度地图) JS API GL map view. @keywords BaiduMap, map view, JS API GL, interactive, 百度地图
 */
export declare class BaiduMapView extends MapViewAbstract<BaiduMapInstance, BaiduMapMarker> {
    /**
     * Creates a Baidu Maps JS API GL view bound to a container element. @keywords constructor, initialize, BaiduMapView, loader
     */
    constructor(loader: BaiduMapLoader, element?: HTMLElement, options?: MapViewOptions, errorCenter?: ErrorCenterInstance);
}