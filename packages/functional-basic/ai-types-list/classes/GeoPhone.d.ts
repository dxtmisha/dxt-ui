// md5:e0d49cae1d7224fe1674a2d784f28fc8 true
/** Stores and processes phone number masks and dial codes. @keywords phone, masks, dial-codes, country-phone */
export declare class GeoPhone {
    /** Retrieves phone mask and country info by country/language code. @keywords phone-mask, country-code, get-phone */
    static get(code: string): GeoPhoneValue | undefined;
    /** Retrieves complete mask data and alternative subcodes by country code. @keywords phone-map, subcodes, country-mask */
    static getByCode(code: string): GeoPhoneMap | undefined;
    /** Resolves phone mask information matching a given phone number. @keywords phone-lookup, match-phone, mask-info */
    static getByPhone(phone: string): GeoPhoneMapInfo;
    /** Resolves complete phone information, including formatted and normalized numbers. @keywords format-phone, phone-info, partial-mask */
    static getByPhoneFull(phone: string, isPartial?: boolean): GeoPhoneMapInfoFull;
    /** Returns a list of distinct dial codes for a country code. @keywords dial-codes, country-calling-codes, phone-codes */
    static getCodes(code: string): string[];
    /** Returns a list of all phone masks. @keywords phone-list, all-masks, phone-values */
    static getList(): GeoPhoneValue[];
    /** Returns a prefix tree map of phone codes. @keywords phone-tree, prefix-map, phone-map */
    static getMap(): Record<string, GeoPhoneMap>;
    /** Resets cached phone list and prefix map to force rebuilding on next access. @keywords cache-reset, clear-cache, phone-reset */
    static reset(): void;
    /** Strips all non-digit characters from a phone number string. @keywords sanitize-phone, clean-phone, digits-only */
    static cleanPhone(value: string): string;
}