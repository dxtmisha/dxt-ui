import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/GeoFlag - Country Flags`}),`
`,c.jsx(n.h1,{id:`geoflag-class`,children:`GeoFlag Class`}),`
`,c.jsxs(n.p,{children:[`A class for working with country flags and geographic information. It provides a convenient interface for retrieving flag icons, localized country names, and languages. It uses the `,c.jsx(n.code,{children:`Geo`}),` and `,c.jsx(n.code,{children:`GeoIntl`}),` singletons to correctly resolve data based on the current locale.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flag Dictionary`}),` — built-in static `,c.jsx(n.code,{children:`flags`}),` list mapping ISO 3166-1 alpha-2 codes to icon names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Localized Data`}),` — automatic translation of country and language names into the current interface language.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`National Support`}),` — the ability to retrieve country names in their "native" language (e.g., "Japan" and "日本" simultaneously).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scalability`}),` — support for filtering and retrieving full lists for country selectors.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To create an instance, use the `,c.jsx(n.code,{children:`GeoFlag(code)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — country or locale code (e.g., `,c.jsx(n.code,{children:`'US'`}),`, `,c.jsx(n.code,{children:`'en-US'`}),`). If not specified, the current locale from the `,c.jsx(n.code,{children:`Geo`}),` system is used.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

// With current locale
const flag = new GeoFlag()

// For a specific country
const usFlag = new GeoFlag('en-US')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code?: string): GeoFlagItem | undefined`}),` — Returns a full data object about a country.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Returns the current country or locale code of the instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFlag(code?: string): string | undefined`}),` — Returns only the flag icon identifier (e.g., `,c.jsx(n.code,{children:`'f-us'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(code?: string): GeoFlagItem | undefined`}),` — Returns language and flag information (where `,c.jsx(n.code,{children:`label`}),` and `,c.jsx(n.code,{children:`value`}),` correspond to the language).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lists`,children:`Lists`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Returns an array of country data, sorted alphabetically by default.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Returns a deduplicated list of languages, sorted alphabetically by default.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNational(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Returns a list of countries with national names, sorted alphabetically by default.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNationalLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Returns a list of languages with their national names, sorted alphabetically by default.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCode(code: string): this`}),` — Changes the base locale for the current instance.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`list-methods`,children:`List Methods`}),`
`,c.jsxs(n.p,{children:[`When an explicit `,c.jsx(n.code,{children:`codes`}),` list contains an unknown code, the list methods use the first country in the `,c.jsx(n.code,{children:`Geo`}),` catalog for that code. With the current catalog, `,c.jsx(n.code,{children:`getNational(['FR', 'ZZ'])`}),` returns France and the United States. Language lists use the fallback country's language and still remove duplicate languages.`]}),`
`,c.jsx(n.p,{children:`The main difference between the methods lies in the language in which the country and language names are returned:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getList`})}),` — returns names only in the language set in the class instance (e.g., everything in English).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getNational`})}),` — returns names in your interface language + adds original names in the country's own language (e.g., "Japan" and "日本").`]}),`
`]}),`
`,c.jsx(n.h3,{id:`example-of-the-difference-in-result`,children:`Example of the difference in result:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const geo = new GeoFlag('en-US') // English language is set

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`geoflagitem`,children:c.jsx(n.code,{children:`GeoFlagItem`})}),`
`,c.jsx(n.p,{children:`Basic flag information object.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`country`}),`: string — Localized country name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`countryCode`}),`: string — Country code (ISO alpha-2).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language`}),`: string — Localized language name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`languageCode`}),`: string — Language code (ISO 639-1).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`standard`}),`: string — Full locale standard (e.g., `,c.jsx(n.code,{children:`en-US`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon`}),`: string | undefined — Flag icon name (prefix `,c.jsx(n.code,{children:`f-`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label`}),`: string — Display label (matches `,c.jsx(n.code,{children:`country`}),` or `,c.jsx(n.code,{children:`language`}),` by default).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),`: string — Selection value (country code or language code).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phoneCode`}),`: string | undefined — Country phone code (e.g., `,c.jsx(n.code,{children:`+1`}),`, `,c.jsx(n.code,{children:`+7`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geoflagnational`,children:c.jsx(n.code,{children:`GeoFlagNational`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`GeoFlagItem`}),` with additional fields:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nationalCountry`}),`: string — Country name in its native language.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nationalLanguage`}),`: string — Language name in its native language.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description`}),`: string — Brief description (duplicates `,c.jsx(n.code,{children:`nationalCountry`}),` in `,c.jsx(n.code,{children:`getNational`}),` or `,c.jsx(n.code,{children:`nationalLanguage`}),` in `,c.jsx(n.code,{children:`getNationalLanguage`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`list-of-popular-countries-with-national-names`,children:`List of Popular Countries with National Names`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const geo = new GeoFlag('en-US')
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};