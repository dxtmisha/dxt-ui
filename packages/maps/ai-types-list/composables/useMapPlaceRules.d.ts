// md5:6da591fff10ff486360ae62920a4f7ff true
/** Returns the `PlaceRulesContract` built from `MapConfig` rules (cached per request and invalidated on config change), preserving custom `PlaceRules` subclasses or contract objects. @keywords useMapPlaceRules place rules MapConfig ServerStorage cache default */
export declare function useMapPlaceRules(): PlaceRulesContract<PlaceAbstract<unknown>>;
/** Returns a `PlaceRulesContract` built from an explicit `rules` override (`PlaceRulesContract`, single `PlaceRuleSet`, or array of sets) for a custom place type. @keywords useMapPlaceRules place rules override PlaceRuleSet custom place type */
export declare function useMapPlaceRules<RawPlace, Place extends PlaceAbstract<RawPlace>>(rules: PlaceRulesContract<Place> | PlaceRuleSet<Place> | readonly PlaceRuleSet<Place>[]): PlaceRulesContract<Place>;
/** Returns a `PlaceRulesContract` from optional rules input, falling back to `MapConfig` rules when omitted. @keywords useMapPlaceRules place rules optional override MapPlaceRulesInput */
export declare function useMapPlaceRules(rules?: MapPlaceRulesInput): PlaceRulesContract<PlaceAbstract<unknown>>;