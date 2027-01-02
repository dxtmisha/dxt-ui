import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoInstance - Geographic Data Instance`}),`
`,c.jsx(t.h1,{id:`geoinstance-class`,children:`GeoInstance Class`}),`
`,c.jsxs(t.p,{children:[`An instance-based class for managing geographical data. It handles language codes (ISO 639-1), country codes (ISO 3166-1 alpha-2), time zones, and localization. Unlike the static `,c.jsx(t.code,{children:`Geo`}),` class, `,c.jsx(t.code,{children:`GeoInstance`}),` allows creating independent objects with their own state, which is particularly useful for request isolation in SSR or multi-context environments.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Object-Oriented`}),` — allows creating multiple instances with different configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auto-Detection`}),` — intelligently identifies the locale via storage or environment defaults during initialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Media Database Integration`}),` — provides access to a comprehensive database of countries and languages from the `,c.jsx(t.code,{children:`@dxtmisha/media`}),` library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Time Management`}),` — instance-level setting and retrieval of time zone offsets.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.p,{children:`You can create a new instance of the class to manage a specific geographic context.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geo = new GeoInstance()

// Get the current language code
console.log(geo.getLanguage()) // e.g., 'en'

// Set a new locale for this instance
geo.set('fr-FR')

// Get the formatted time zone
console.log(geo.getTimezoneFormat()) // e.g., '+00:00'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItemFull`}),` — Returns the full data object for the current country and language.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): GeoItemFull`}),` — `,c.jsxs(t.em,{children:[`(Deprecated: use `,c.jsx(t.code,{children:`get()`}),`)`]}),` Returns the current `,c.jsx(t.code,{children:`GeoItemFull`}),` data object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Returns the normalized 2-letter ISO code of the current country (uppercase).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Returns the normalized ISO code of the current language (lowercase).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStandard(): string`}),` — Returns the combined canonical locale string based on current settings (e.g., `,c.jsx(t.code,{children:`'en-VN'`}),`, `,c.jsx(t.code,{children:`'ru-BY'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Returns the currently set raw location string (e.g., `,c.jsx(t.code,{children:`'ru-BY_BY'`}),`, `,c.jsx(t.code,{children:`'us-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationCountry(): string`}),` — Returns the raw country code extracted directly from the location string (e.g., `,c.jsx(t.code,{children:`'BY_BY'`}),`, `,c.jsx(t.code,{children:`'QQ'`}),`, or `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationLanguage(): string`}),` — Returns the raw language code extracted directly from the location string (e.g., `,c.jsx(t.code,{children:`'us'`}),`, `,c.jsx(t.code,{children:`'qq'`}),`, or `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Returns the code for the first day of the week (e.g., `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezone(): number`}),` — Returns the time zone offset in minutes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Returns the time zone offset in string format (e.g., `,c.jsx(t.code,{children:`'+03:00'`}),`). With `,c.jsx(t.code,{children:`configuredOnly`}),` set to `,c.jsx(t.code,{children:`true`}),`, returns `,c.jsx(t.code,{children:`''`}),` when no offset was explicitly set.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`selection`,children:`Selection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoItem[]`}),` — Returns the full list of available countries and languages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Resolves full geographic data by code (priority: full `,c.jsx(t.code,{children:`language-country`}),` match -> country -> language -> first item in `,c.jsx(t.code,{children:`GeoList`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Searches for an exact match by full locale code (e.g., `,c.jsx(t.code,{children:`'ru-RU'`}),`, `,c.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Searches for country data by primary or alternative country code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Searches for country data by primary or alternative language code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(code?: string): GeoItemFull`}),` — `,c.jsxs(t.em,{children:[`(Deprecated: use `,c.jsx(t.code,{children:`getByCode()`}),`)`]}),` Alias for `,c.jsx(t.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code?: string, save?: boolean): this`}),` — Sets the location for the current instance, optionally persists it in storage and cookie, and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimezone(timezone: number): this`}),` — Sets a custom time zone offset in minutes and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Sets the default fallback location code or resolver function and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): this`}),` — Adds a new country or merges data into an existing country in `,c.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): this`}),` — Adds or updates multiple countries in `,c.jsx(t.code,{children:`GeoList`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toStandard(item?: GeoItem, language?: string, raw?: boolean): string`}),` — Generates a standard `,c.jsx(t.code,{children:`'language-country'`}),` string from a `,c.jsx(t.code,{children:`GeoItem`}),` object.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`climate-and-seasons`,children:`Climate and Seasons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSouthernHemisphere(): boolean`}),` — Checks whether the current country is in the Southern Hemisphere.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClimate(): GeoClimate`}),` — Returns the climatic belt of the current country.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHemisphere(): GeoHemisphere`}),` — Returns the hemisphere (`,c.jsx(t.code,{children:`'north'`}),` or `,c.jsx(t.code,{children:`'south'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRegion(): GeoRegion`}),` — Returns the geographic world region.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeason(date?: Date): GeoSeason`}),` — Returns the meteorological season, inverted in the Southern Hemisphere.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeOfDay(date?: Date): GeoTimeOfDay`}),` — Returns the time of day (`,c.jsx(t.code,{children:`'morning'`}),`, `,c.jsx(t.code,{children:`'day'`}),`, `,c.jsx(t.code,{children:`'evening'`}),`, `,c.jsx(t.code,{children:`'night'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`isolated-contexts`,children:`Isolated Contexts`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geoEN = new GeoInstance()
geoEN.set('en-US')

const geoRU = new GeoInstance()
geoRU.set('ru-RU')

console.log(geoEN.getLanguage()) // 'en'
console.log(geoRU.getLanguage()) // 'ru'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};