import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoFlag - Country Flags`}),`
`,c.jsx(t.h1,{id:`geoflag-class`,children:`GeoFlag Class`}),`
`,c.jsxs(t.p,{children:[`A class for working with country flags and geographic information. It provides a convenient interface for retrieving flag icons, localized country names, and languages. It uses the `,c.jsx(t.code,{children:`Geo`}),` and `,c.jsx(t.code,{children:`GeoIntl`}),` singletons to correctly resolve data based on the current locale.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flag Dictionary`}),` — built-in static `,c.jsx(t.code,{children:`flags`}),` list mapping ISO 3166-1 alpha-2 codes to icon names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Localized Data`}),` — automatic translation of country and language names into the current interface language.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`National Support`}),` — the ability to retrieve country names in their "native" language (e.g., "Japan" and "日本" simultaneously).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scalability`}),` — support for filtering and retrieving full lists for country selectors.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create an instance, use the `,c.jsx(t.code,{children:`GeoFlag(code)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — country or locale code (e.g., `,c.jsx(t.code,{children:`'US'`}),`, `,c.jsx(t.code,{children:`'en-US'`}),`). If not specified, the current locale from the `,c.jsx(t.code,{children:`Geo`}),` system is used.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

// With current locale
const flag = new GeoFlag()

// For a specific country
const usFlag = new GeoFlag('en-US')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code?: string): GeoFlagItem | undefined`}),` — Returns a full data object about a country.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Returns the current country or locale code of the instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFlag(code?: string): string | undefined`}),` — Returns only the flag icon identifier (e.g., `,c.jsx(t.code,{children:`'f-us'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(code?: string): GeoFlagItem | undefined`}),` — Returns language and flag information (where `,c.jsx(t.code,{children:`label`}),` and `,c.jsx(t.code,{children:`value`}),` correspond to the language).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lists`,children:`Lists`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Returns an array of country data, sorted alphabetically by default.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Returns a deduplicated list of languages, sorted alphabetically by default.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNational(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Returns a list of countries with national names, sorted alphabetically by default.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNationalLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Returns a list of languages with their national names, sorted alphabetically by default.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCode(code: string): this`}),` — Changes the base locale for the current instance.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`list-methods`,children:`List Methods`}),`
`,c.jsxs(t.p,{children:[`When an explicit `,c.jsx(t.code,{children:`codes`}),` list contains an unknown code, the list methods use the first country in the `,c.jsx(t.code,{children:`Geo`}),` catalog for that code. With the current catalog, `,c.jsx(t.code,{children:`getNational(['FR', 'ZZ'])`}),` returns France and the United States. Language lists use the fallback country's language and still remove duplicate languages.`]}),`
`,c.jsx(t.p,{children:`The main difference between the methods lies in the language in which the country and language names are returned:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getList`})}),` — returns names only in the language set in the class instance (e.g., everything in English).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getNational`})}),` — returns names in your interface language + adds original names in the country's own language (e.g., "Japan" and "日本").`]}),`
`]}),`
`,c.jsx(t.h3,{id:`example-of-the-difference-in-result`,children:`Example of the difference in result:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const geo = new GeoFlag('en-US') // English language is set

// 1. getList returns only the translation
const list = geo.getList(['JP']) 
/* 
[{ country: 'Japan', ... }] 
*/

// 2. getNational returns the translation + original name
const national = geo.getNational(['JP']) 
/* 
[{ 
  country: 'Japan', 
  nationalCountry: '日本', 
  ... 
}] 
*/
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`geoflagitem`,children:c.jsx(t.code,{children:`GeoFlagItem`})}),`
`,c.jsx(t.p,{children:`Basic flag information object.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`country`}),`: string — Localized country name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`countryCode`}),`: string — Country code (ISO alpha-2).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language`}),`: string — Localized language name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`languageCode`}),`: string — Language code (ISO 639-1).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`standard`}),`: string — Full locale standard (e.g., `,c.jsx(t.code,{children:`en-US`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon`}),`: string | undefined — Flag icon name (prefix `,c.jsx(t.code,{children:`f-`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label`}),`: string — Display label (matches `,c.jsx(t.code,{children:`country`}),` or `,c.jsx(t.code,{children:`language`}),` by default).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value`}),`: string — Selection value (country code or language code).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phoneCode`}),`: string | undefined — Country phone code (e.g., `,c.jsx(t.code,{children:`+1`}),`, `,c.jsx(t.code,{children:`+7`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geoflagnational`,children:c.jsx(t.code,{children:`GeoFlagNational`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`GeoFlagItem`}),` with additional fields:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nationalCountry`}),`: string — Country name in its native language.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nationalLanguage`}),`: string — Language name in its native language.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description`}),`: string — Brief description (duplicates `,c.jsx(t.code,{children:`nationalCountry`}),` in `,c.jsx(t.code,{children:`getNational`}),` or `,c.jsx(t.code,{children:`nationalLanguage`}),` in `,c.jsx(t.code,{children:`getNationalLanguage`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`list-of-popular-countries-with-national-names`,children:`List of Popular Countries with National Names`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const geo = new GeoFlag('en-US')
const list = geo.getNational(['US', 'CN', 'JP'])

/* 
Result:
[
  { 
    country: 'United States', 
    nationalCountry: 'United States', 
    icon: 'f-us', 
    ... 
  },
  { 
    country: 'China', 
    nationalCountry: '中国', 
    icon: 'f-cn', 
    ... 
  },
  { 
    country: 'Japan', 
    nationalCountry: '日本', 
    icon: 'f-jp', 
    ... 
  }
]
*/
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};