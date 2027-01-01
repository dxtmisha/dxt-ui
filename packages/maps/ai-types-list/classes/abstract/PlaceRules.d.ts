// md5:8f2b81292b0b354e2eb3794ef57d31e6 true
/** Normalizes places via rule sets selected by user country, with first matching rule applied and pure-TypeScript polygon checks @keywords place normalization rules country polygon disputed territories */
export declare class PlaceRules<RawPlace = unknown, Place extends PlaceAbstract<RawPlace> = PlaceAbstract<RawPlace>> implements PlaceRulesContract<Place> {
    /** Creates rule engine from country-grouped rule sets @keywords constructor rule sets country */
    constructor(ruleSets?: readonly PlaceRuleSet<Place>[]);
    /** Returns shallow copy of configured rule sets @keywords get rule sets config */
    getRuleSets(): readonly PlaceRuleSet<Place>[];
    /** Returns requested country code plus deduplicated secondary country codes @keywords secondary country codes lookup */
    getSecondaryCountryCodes(countryCode: string): string[];
    /** Applies first matching rule to place, optionally resolving neutral-language place @keywords apply rule place neutral language */
    apply(place: Place, resolveNeutralPlace?: (place: Place) => Promise<Place>): Promise<Place>;
    /** Applies rules to places and filters empty entries @keywords apply list places filter empty */
    applyList(places: readonly Place[], resolveNeutralPlace?: (place: Place) => Promise<Place>): Promise<Place[]>;
}