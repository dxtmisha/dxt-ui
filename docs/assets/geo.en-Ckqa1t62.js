import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/3. Geo and Formatting`}),`
`,c.jsx(t.h1,{id:`geo-and-formatting`,children:`Geo and Formatting`}),`
`,c.jsx(t.p,{children:`Tools for managing localization (i18n), geographic data, and smart formatting. The system automatically detects user settings and ensures correct display of currencies, dates, and numbers according to government standards.`}),`
`,c.jsx(t.h2,{id:`localization-geo`,children:`Localization (Geo)`}),`
`,c.jsx(t.p,{children:`Manage global state for country, language, and timezone. Supports browser auto-detection and session persistence.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Global Settings
Geo.set('en-US', true)      // Set locale and persist in browser
Geo.setTimezone(-300)       // Override timezone offset
Geo.getCountry()            // 'US'

// Reference data
const list = Geo.getList()  // Full list of countries and languages
const current = Geo.getItem() // Current locale data object
const hasFR = Geo.getList().some(item => item.country === 'FR') // Check if country is supported
`})}),`
`,c.jsx(t.h2,{id:`formatting-geointl`,children:`Formatting (GeoIntl)`}),`
`,c.jsxs(t.p,{children:[`A universal engine for data formatting built on native `,c.jsx(t.code,{children:`Intl`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance()

// Numbers & Currencies
intl.currency(1000, 'USD')          // '$1,000.00'
intl.percent(0.15)                  // '15%'

// Dates & Time
intl.date(new Date(), 'full')       // Full long-form date
intl.relative(new Date() - 3600000) // '1 hour ago'
intl.relativeLimit(pastDate, 7)     // Relative (up to 7 days) or absolute date

// Utilities
intl.plural(5, 'apple|apples')      // Pluralization
intl.sizeFile(1024 * 1024)          // '1 MB'
intl.sort(['apple', 'Zebra', 'banana']) // Locale-aware smart sorting
intl.display('DE', 'region')       // 'Germany' (localized)
`})}),`
`,c.jsx(t.h2,{id:`country-flags-geoflag`,children:`Country Flags (GeoFlag)`}),`
`,c.jsx(t.p,{children:`Retrieve flag icons and country names in native or system language.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

const geoFlag = new GeoFlag('en-US')

// Specific country data
const ru = geoFlag.get('RU') // { icon: 'f-ru', country: 'Russia', area: '7', ... }

// List names in their native language
const native = geoFlag.getNational(['DE']) 
// [{ country: 'Germany', nationalCountry: 'Deutschland', ... }]
`})}),`
`,c.jsx(t.h2,{id:`phones-geophone`,children:`Phones (GeoPhone)`}),`
`,c.jsx(t.p,{children:`Auto-detect country by phone number and work with international masks.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Smart Detection
const { item, phone } = GeoPhone.getByPhone('14155552671') 
// item — country data (US), phone — cleaned number

// Formatting
GeoPhone.getByPhoneFull('14155552671').format // '+1 (415) 555-2671'
GeoPhone.cleanPhone(' +1 (415) 555-2671 ') // '14155552671' (cleaning)
`})}),`
`,c.jsx(t.h2,{id:`lists-formatters`,children:`Lists (Formatters)`}),`
`,c.jsxs(t.p,{children:[`Bulk transformation of object arrays. Automatically creates new properties with a `,c.jsx(t.code,{children:`Format`}),` suffix.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Formatters, FormattersType } from '@dxtmisha/functional-basic'

const options = {
  price: { type: FormattersType.currency, options: { options: 'USD' } },
  birthday: { type: FormattersType.date },
  name: { type: FormattersType.name, options: { firstPropName: 'firstName', lastPropName: 'lastName' } }, // Combines firstName/lastName
  count: { type: FormattersType.plural, options: { words: 'item|items' } },
  status: { 
    transformation: (v) => v === 1 ? 'Ok' : 'Error' 
  }
}

// transformed — copy of data with priceFormat, birthdayFormat, etc.
const transformed = new Formatters(options, data).to()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};