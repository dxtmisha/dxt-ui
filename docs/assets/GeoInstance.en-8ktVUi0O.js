import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoInstance - Geographic Data Instance`}),`
`,c.jsx(n.h1,{id:`geoinstance-class`,children:`GeoInstance Class`}),`
`,c.jsxs(n.p,{children:[`An instance-based class for managing geographical data. It handles language codes (ISO 639-1), country codes (ISO 3166-1 alpha-2), time zones, and localization. Unlike the static `,c.jsx(n.code,{children:`Geo`}),` class, `,c.jsx(n.code,{children:`GeoInstance`}),` allows creating independent objects with their own state, which is particularly useful for request isolation in SSR or multi-context environments.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Object-Oriented`}),` — allows creating multiple instances with different configurations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auto-Detection`}),` — intelligently identifies the locale via storage or environment defaults during initialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Media Database Integration`}),` — provides access to a comprehensive database of countries and languages from the `,c.jsx(n.code,{children:`@dxtmisha/media`}),` library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Time Management`}),` — instance-level setting and retrieval of time zone offsets.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.p,{children:`You can create a new instance of the class to manage a specific geographic context.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geo = new GeoInstance()

// Get the current language code
console.log(geo.getLanguage()) // e.g., 'en'

// Set a new locale for this instance
geo.set('fr-FR')

// Get the formatted time zone
console.log(geo.getTimezoneFormat()) // e.g., '+00:00'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItemFull`}),` — Returns the full data object for the current country and language.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): GeoItemFull`}),` — `,c.jsxs(n.em,{children:[`(Deprecated: use `,c.jsx(n.code,{children:`get()`}),`)`]}),` Returns the current `,c.jsx(n.code,{children:`GeoItemFull`}),` data object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Returns the normalized 2-letter ISO code of the current country (uppercase).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Returns the normalized ISO code of the current language (lowercase).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStandard(): string`}),` — Returns the combined canonical locale string based on current settings (e.g., `,c.jsx(n.code,{children:`'en-VN'`}),`, `,c.jsx(n.code,{children:`'ru-BY'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Returns the currently set raw location string (e.g., `,c.jsx(n.code,{children:`'ru-BY_BY'`}),`, `,c.jsx(n.code,{children:`'us-US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationCountry(): string`}),` — Returns the raw country code extracted directly from the location string (e.g., `,c.jsx(n.code,{children:`'BY_BY'`}),`, `,c.jsx(n.code,{children:`'QQ'`}),`, or `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationLanguage(): string`}),` — Returns the raw language code extracted directly from the location string (e.g., `,c.jsx(n.code,{children:`'us'`}),`, `,c.jsx(n.code,{children:`'qq'`}),`, or `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDay(): string`}),` — Returns the code for the first day of the week (e.g., `,c.jsx(n.code,{children:`'Mo'`}),`, `,c.jsx(n.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezone(): number`}),` — Returns the time zone offset in minutes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Returns the time zone offset in string format (e.g., `,c.jsx(n.code,{children:`'+03:00'`}),`). With `,c.jsx(n.code,{children:`configuredOnly`}),` set to `,c.jsx(n.code,{children:`true`}),`, returns `,c.jsx(n.code,{children:`''`}),` when no offset was explicitly set.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`selection`,children:`Selection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoItem[]`}),` — Returns the full list of available countries and languages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Resolves full geographic data by code (priority: full `,c.jsx(n.code,{children:`language-country`}),` match -> country -> language -> first item in `,c.jsx(n.code,{children:`GeoList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Searches for an exact match by full locale code (e.g., `,c.jsx(n.code,{children:`'ru-RU'`}),`, `,c.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Searches for country data by primary or alternative country code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Searches for country data by primary or alternative language code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(code?: string): GeoItemFull`}),` — `,c.jsxs(n.em,{children:[`(Deprecated: use `,c.jsx(n.code,{children:`getByCode()`}),`)`]}),` Alias for `,c.jsx(n.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code?: string, save?: boolean): this`}),` — Sets the location for the current instance, optionally persists it in storage and cookie, and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimezone(timezone: number): this`}),` — Sets a custom time zone offset in minutes and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Sets the default fallback location code or resolver function and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): this`}),` — Adds a new country or merges data into an existing country in `,c.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): this`}),` — Adds or updates multiple countries in `,c.jsx(n.code,{children:`GeoList`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toStandard(item?: GeoItem, language?: string, raw?: boolean): string`}),` — Generates a standard `,c.jsx(n.code,{children:`'language-country'`}),` string from a `,c.jsx(n.code,{children:`GeoItem`}),` object.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`climate-and-seasons`,children:`Climate and Seasons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSouthernHemisphere(): boolean`}),` — Checks whether the current country is in the Southern Hemisphere.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClimate(): GeoClimate`}),` — Returns the climatic belt of the current country.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHemisphere(): GeoHemisphere`}),` — Returns the hemisphere (`,c.jsx(n.code,{children:`'north'`}),` or `,c.jsx(n.code,{children:`'south'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRegion(): GeoRegion`}),` — Returns the geographic world region.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeason(date?: Date): GeoSeason`}),` — Returns the meteorological season, inverted in the Southern Hemisphere.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeOfDay(date?: Date): GeoTimeOfDay`}),` — Returns the time of day (`,c.jsx(n.code,{children:`'morning'`}),`, `,c.jsx(n.code,{children:`'day'`}),`, `,c.jsx(n.code,{children:`'evening'`}),`, `,c.jsx(n.code,{children:`'night'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`isolated-contexts`,children:`Isolated Contexts`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geoEN = new GeoInstance()
geoEN.set('en-US')

const geoRU = new GeoInstance()
geoRU.set('ru-RU')

console.log(geoEN.getLanguage()) // 'en'
console.log(geoRU.getLanguage()) // 'ru'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};