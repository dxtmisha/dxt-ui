// md5:bb28ea6254394318662cc188668eb016 true
/** Place data returned by Baidu Maps (百度地图) Web Service API. @keywords baidu place maps web-service data */
export declare class BaiduPlace extends PlaceAbstract<BaiduRawPlace> {
    /** Creates a Baidu place instance from raw data, language, and public coordinate system. @keywords constructor baidu place */
    constructor(item?: BaiduRawPlace, language?: string, coordinateSystem?: Exclude<MapCoordinateSystem, 'gcj02'>);
}