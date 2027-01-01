import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Geo - Global Geographic Data`}),`
`,c.jsx(n.h1,{id:`geo-class`,children:`Geo Class`}),`
`,c.jsx(n.p,{children:`A static utility class for centralized management of the application's geographical data. It handles language codes (ISO 639-1), country codes (ISO 3166-1 alpha-2), time zones, and localization. The class automatically detects environment settings and ensures consistent usage across the entire system.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auto-Detection`}),` — intelligently identifies the user's locale via storage or environment defaults.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persistence`}),` — utilizes `,c.jsx(n.code,{children:`DataStorage`}),` to save and restore user-selected language and country preferences.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Media Database Integration`}),` — provides access to a comprehensive database of countries and languages from the `,c.jsx(n.code,{children:`@dxtmisha/media`}),` library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Time Management`}),` — centralized setting and retrieval of time zone offsets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Access`}),` — all methods are static, providing a convenient global interface without manual instantiation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.p,{children:`Since the class is static, its methods can be called directly.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Get the current language code
console.log(Geo.getLanguage()) // e.g., 'en'

// Set a new locale and save it
Geo.set('fr-FR', true)

// Get the formatted time zone
console.log(Geo.getTimezoneFormat()) // e.g., '+00:00'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`general-information`,children:`General Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItemFull`}),` — Returns the full data object for the current country and language.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Returns the 2-letter code of the current country (uppercase).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Returns the 2-letter code of the current language (lowercase).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStandard(): string`}),` — Returns the combined locale string (e.g., `,c.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDay(): string`}),` — Returns the code for the first day of the week for the current locale (e.g., `,c.jsx(n.code,{children:`'Mo'`}),`, `,c.jsx(n.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Returns the currently set locale as a string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationCountry(): string`}),` — Returns the country code extracted from the current location string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationLanguage(): string`}),` — Returns the language code extracted from the current location string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getObject(): GeoInstance`}),` — Returns the request-isolated `,c.jsx(n.code,{children:`GeoInstance`}),` instance from `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): GeoItemFull`}),` — Returns a copy of the current settings object, accounting for the language.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezone(): number`}),` — Returns the time zone offset in minutes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Returns the time zone offset in string format (e.g., `,c.jsx(n.code,{children:`'+03:00'`}),`). With `,c.jsx(n.code,{children:`configuredOnly`}),` set to `,c.jsx(n.code,{children:`true`}),`, returns `,c.jsx(n.code,{children:`''`}),` when no offset was explicitly set.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lists-and-search`,children:`Lists and Search`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoItem[]`}),` — Returns the full list of available countries and languages from the media database.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Searches for data by language or country code (with fallback support).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code: string): GeoItem | undefined`}),` — Searches for an exact match by full locale code (language-country).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country: string): GeoItem | undefined`}),` — Searches for data by country code or alternative name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language: string): GeoItem | undefined`}),` — Searches for data by language code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(code: string): GeoItemFull`}),` — An alias for the `,c.jsx(n.code,{children:`getByCode`}),` method.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`data-manipulation-setters`,children:`Data Manipulation (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code: string, save?: boolean): void`}),` — Globally sets the current locale. If `,c.jsx(n.code,{children:`save`}),` is `,c.jsx(n.code,{children:`true`}),`, saves the choice to `,c.jsx(n.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimezone(timezone: number): void`}),` — Sets a custom time zone offset in minutes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`}),` — Sets the default fallback value or provider function for the country/locale code.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`country-management`,children:`Country Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoInstance`}),` — Adds or merges geo data for the specified country.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): GeoInstance`}),` — Adds or merges geo data for multiple countries.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`utilities`,children:`Utilities`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toStandard(item: GeoItem): string`}),` — A static method for generating a standard `,c.jsx(n.code,{children:`'language-country'`}),` string from a `,c.jsx(n.code,{children:`GeoItem`}),` object.`]}),`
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
`,c.jsx(n.h3,{id:`manual-locale-setup-on-app-launch`,children:`Manual Locale Setup on App Launch`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Assume we retrieved user settings from an API
const userLocale = 'ja-JP'

Geo.set(userLocale)
console.log(Geo.getCountry()) // 'JP'
`})}),`
`,c.jsx(n.h3,{id:`working-with-time-zones`,children:`Working with Time Zones`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Setting the offset for Tokyo (UTC+9)
Geo.setTimezone(-540) // offset in minutes (9 * 60)

console.log(Geo.getTimezoneFormat()) // '+09:00'
`})}),`
`,c.jsx(n.h3,{id:`retrieving-country-list-for-a-selector`,children:`Retrieving Country List for a Selector`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const countries = Geo.getList().map(item => ({
  value: item.country,
  label: \`\${item.language.toUpperCase()} - \${item.country}\`
}))
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};