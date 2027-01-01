// md5:83911761870a7e680e25d3b27eb32968 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Places and geocoding service built on Baidu Maps (百度地图) Web Service API, converting coordinates between BD-09 and the loader's public coordinate system. @keywords Baidu places geocoding coordinates BD-09 search */
export declare class BaiduPlacesService extends PlacesServiceAbstract<BaiduRawPlace, BaiduPlace> {
    /** Creates a Baidu places service using the given loader, optional normalization rules, and error reporting center. @keywords constructor Baidu places service init */
    constructor(loader: BaiduMapLoader, rules?: PlaceRulesContract<BaiduPlace>, errorCenter?: ErrorCenterInstance);
}