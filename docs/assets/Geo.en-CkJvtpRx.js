import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Geo - Global Geographic Data`}),`
`,c.jsx(t.h1,{id:`geo-class`,children:`Geo Class`}),`
`,c.jsx(t.p,{children:`A static utility class for centralized management of the application's geographical data. It handles language codes (ISO 639-1), country codes (ISO 3166-1 alpha-2), time zones, and localization. The class automatically detects environment settings and ensures consistent usage across the entire system.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auto-Detection`}),` — intelligently identifies the user's locale via storage or environment defaults.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persistence`}),` — utilizes `,c.jsx(t.code,{children:`DataStorage`}),` to save and restore user-selected language and country preferences.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Media Database Integration`}),` — provides access to a comprehensive database of countries and languages from the `,c.jsx(t.code,{children:`@dxtmisha/media`}),` library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Time Management`}),` — centralized setting and retrieval of time zone offsets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Access`}),` — all methods are static, providing a convenient global interface without manual instantiation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.p,{children:`Since the class is static, its methods can be called directly.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Get the current language code
console.log(Geo.getLanguage()) // e.g., 'en'

// Set a new locale and save it
Geo.set('fr-FR', true)

// Get the formatted time zone
console.log(Geo.getTimezoneFormat()) // e.g., '+00:00'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`general-information`,children:`General Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItemFull`}),` — Returns the full data object for the current country and language.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Returns the 2-letter code of the current country (uppercase).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Returns the 2-letter code of the current language (lowercase).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStandard(): string`}),` — Returns the combined locale string (e.g., `,c.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Returns the code for the first day of the week for the current locale (e.g., `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Returns the currently set locale as a string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationCountry(): string`}),` — Returns the country code extracted from the current location string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationLanguage(): string`}),` — Returns the language code extracted from the current location string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getObject(): GeoInstance`}),` — Returns the request-isolated `,c.jsx(t.code,{children:`GeoInstance`}),` instance from `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): GeoItemFull`}),` — Returns a copy of the current settings object, accounting for the language.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezone(): number`}),` — Returns the time zone offset in minutes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Returns the time zone offset in string format (e.g., `,c.jsx(t.code,{children:`'+03:00'`}),`). With `,c.jsx(t.code,{children:`configuredOnly`}),` set to `,c.jsx(t.code,{children:`true`}),`, returns `,c.jsx(t.code,{children:`''`}),` when no offset was explicitly set.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lists-and-search`,children:`Lists and Search`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoItem[]`}),` — Returns the full list of available countries and languages from the media database.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Searches for data by language or country code (with fallback support).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code: string): GeoItem | undefined`}),` — Searches for an exact match by full locale code (language-country).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country: string): GeoItem | undefined`}),` — Searches for data by country code or alternative name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language: string): GeoItem | undefined`}),` — Searches for data by language code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(code: string): GeoItemFull`}),` — An alias for the `,c.jsx(t.code,{children:`getByCode`}),` method.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`data-manipulation-setters`,children:`Data Manipulation (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code: string, save?: boolean): void`}),` — Globally sets the current locale. If `,c.jsx(t.code,{children:`save`}),` is `,c.jsx(t.code,{children:`true`}),`, saves the choice to `,c.jsx(t.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimezone(timezone: number): void`}),` — Sets a custom time zone offset in minutes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`}),` — Sets the default fallback value or provider function for the country/locale code.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`country-management`,children:`Country Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoInstance`}),` — Adds or merges geo data for the specified country.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): GeoInstance`}),` — Adds or merges geo data for multiple countries.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`utilities`,children:`Utilities`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toStandard(item: GeoItem): string`}),` — A static method for generating a standard `,c.jsx(t.code,{children:`'language-country'`}),` string from a `,c.jsx(t.code,{children:`GeoItem`}),` object.`]}),`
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
`,c.jsx(t.h3,{id:`manual-locale-setup-on-app-launch`,children:`Manual Locale Setup on App Launch`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Assume we retrieved user settings from an API
const userLocale = 'ja-JP'

Geo.set(userLocale)
console.log(Geo.getCountry()) // 'JP'
`})}),`
`,c.jsx(t.h3,{id:`working-with-time-zones`,children:`Working with Time Zones`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Setting the offset for Tokyo (UTC+9)
Geo.setTimezone(-540) // offset in minutes (9 * 60)

console.log(Geo.getTimezoneFormat()) // '+09:00'
`})}),`
`,c.jsx(t.h3,{id:`retrieving-country-list-for-a-selector`,children:`Retrieving Country List for a Selector`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const countries = Geo.getList().map(item => ({
  value: item.country,
  label: \`\${item.language.toUpperCase()} - \${item.country}\`
}))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};