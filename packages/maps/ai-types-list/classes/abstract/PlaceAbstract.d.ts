// md5:7ae78aa46642704af207ac69cbc8bf38 true
export declare abstract class PlaceAbstract<RawPlace> {
    /** Creates a place wrapper with optional raw provider data and language. @keywords constructor place init */
    constructor(item?: RawPlace | undefined, language?: string);
    /** Returns true when raw provider data is present. @keywords has data present */
    hasData(): boolean;
    /** Returns the bounding box or viewport, if provided. @keywords bounds viewport bbox */
    getBounds(): MapBounds | undefined;
    /** Returns the city or locality name. @keywords city locality */
    getCity(): string;
    /** Returns geographic coordinates, if known. @keywords coordinates geo latlng */
    getCoordinates(): MapCoordinates | undefined;
    /** Returns the country name. @keywords country name */
    getCountry(): string;
    /** Returns the ISO 3166-1 alpha-2 country code in uppercase. @keywords country code iso */
    getCountryCode(): string;
    /** Returns the city district, suburb or ward name. @keywords district suburb ward */
    getDistrict(): string;
    /** Returns the full formatted address. @keywords formatted address full */
    getFormattedAddress(): string;
    /** Returns the building or house number. @keywords house number building */
    getHouseNumber(): string;
    /** Returns the provider-assigned identifier. @keywords id provider identifier */
    getId(): string;
    /** Returns the display name of the place. @keywords name place display */
    getName(): string;
    /** Returns the postal or ZIP code. @keywords postal zip code */
    getPostalCode(): string;
    /** Returns the unmodified raw provider payload. @keywords raw payload provider */
    getRaw(): RawPlace | undefined;
    /** Returns the first-level administrative area (state, province, region, oblast). @keywords region state province oblast */
    getRegion(): string;
    /** Returns the street or road name. @keywords street road */
    getStreet(): string;
    /** Returns provider-reported place categories or types. @keywords types categories provider */
    getTypes(): readonly string[];
    /** Overrides the city name. @keywords set city override */
    setCity(name: string): this;
    /** Overrides the country name. @keywords set country override */
    setCountry(name: string): this;
    /** Overrides the country code (normalized to uppercase) and its localized country name; unknown codes are ignored. @keywords set country code locale */
    setCountryCode(code: string): this;
    /** Overrides the district name. @keywords set district override */
    setDistrict(name: string): this;
    /** Overrides the formatted address. @keywords set formatted address override */
    setFormattedAddress(address: string): this;
    /** Overrides the house number. @keywords set house number override */
    setHouseNumber(houseNumber: string): this;
    /** Overrides the postal code. @keywords set postal code override */
    setPostalCode(postalCode: string): this;
    /** Overrides the region name. @keywords set region state override */
    setRegion(name: string): this;
    /** Overrides the street name. @keywords set street override */
    setStreet(name: string): this;
    /** Serializes the resolved place fields into a plain object snapshot. @keywords toJSON serialize snapshot */
    toJSON(): MapPlaceData;
}