import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Formatters - Data Formatting Utility`}),`
`,c.jsx(t.h1,{id:`formatters-class`,children:`Formatters Class`}),`
`,c.jsxs(t.p,{children:[`A specialized class for formatting data lists based on a provided configuration. It serves as a bridge between raw data and localized, human-readable strings, utilizing the `,c.jsx(t.code,{children:`GeoIntl`}),` singleton for consistent formatting across different locales.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Declarative Configuration`}),` — Define formatting rules once and apply them to the entire dataset.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Support for Multiple Types`}),` — Built-in support for currencies, dates, names, numbers, plurals, and units.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Transformations`}),` — The ability to provide your own functions for unique formatting needs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Typing`}),` — Full TypeScript support for items, parameters, and resulting formatted lists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Key Generation`}),` — Automatically adds formatted values to items with the `,c.jsx(t.code,{children:`Format`}),` suffix (e.g., `,c.jsx(t.code,{children:`price`}),` becomes `,c.jsx(t.code,{children:`priceFormat`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the constructor `,c.jsx(t.code,{children:`Formatters(options, list)`}),`.`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Options extends FormattersOptionsList`}),` — type of formatting parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`List extends FormattersListProp`}),` — type of input data (array or single item).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Item extends FormattersItemProp<List>`}),` — type of a single item in the list.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Options`}),` — formatting parameters for each column/property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: List`}),` — initial data list for formatting.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Formatters } from '@dxtmisha/functional-basic'

// 1. Defining formatting parameters
const options = {
  price: { 
    type: 'currency', 
    options: { currencyPropName: 'currency' } 
  },
  created: { 
    type: 'date', 
    options: { type: 'datetime' } 
  },
  user: {
    type: 'name',
    options: { lastPropName: 'surname', firstPropName: 'name' }
  }
}

// 2. Raw data
const data = [
  {
    price: 100,
    currency: 'USD',
    created: '2024-03-07T12:00:00',
    name: 'John',
    surname: 'Doe'
  }
]

// 3. Initialization
const formatter = new Formatters(options, data)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`processing`,children:`Processing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(): FormattersReturn<List, Options>`}),` — Returns a new array for array input and a new object for a single item. If no input is set, the result is `,c.jsx(t.code,{children:`undefined`}),`. An empty input array returns `,c.jsx(t.code,{children:`[]`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setList(list?: List): this`}),` — Updates the data for formatting. Supports chaining.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Checks if data is set for processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isArray(): boolean`}),` — Whether the current data is an array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length(): number`}),` — Returns the count of records in the list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): FormattersList<Item>`}),` — Returns the current list as an array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): Options`}),` — Returns the current formatting configuration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`formatting-types-and-parameters`,children:`Formatting Types and Parameters`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FormattersOptionsList`}),` configuration is a dictionary where keys correspond to property names in the data (dot notation `,c.jsx(t.code,{children:`path.to.prop`}),` is supported), and values are `,c.jsx(t.code,{children:`FormattersOptionsItem`}),` objects.`]}),`
`,c.jsxs(t.p,{children:[`Generated field names use `,c.jsx(t.code,{children:`toCamelCase`}),` before appending `,c.jsx(t.code,{children:`Format`}),`. For example, `,c.jsx(t.code,{children:`created_at`}),` produces `,c.jsx(t.code,{children:`createdAtFormat`}),` at runtime. TypeScript's `,c.jsx(t.code,{children:`FormattersKey`}),` only accounts for dot separators and infers `,c.jsx(t.code,{children:`created_atFormat`}),` for this example.`]}),`
`,c.jsxs(t.h3,{id:`general-structure-of-formattersoptionsitem`,children:[`General Structure of `,c.jsx(t.code,{children:`FormattersOptionsItem`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: FormattersType`}),` — Formatter type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (value, item, options) => string`}),` — Custom transformation function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Options`}),` — Parameter object, the structure of which depends on the selected `,c.jsx(t.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`detailed-type-description`,children:`Detailed Type Description`}),`
`,c.jsxs(t.h4,{id:`1-currency-currency`,children:[`1. Currency (`,c.jsx(t.code,{children:`currency`}),`)`]}),`
`,c.jsx(t.p,{children:`Used for localized display of monetary values.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyPropName?: string`}),` — Property name in the item from which the currency code is taken (default is `,c.jsx(t.code,{children:`currency`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: string | Intl.NumberFormatOptions`}),` — You can pass a fixed code (e.g., `,c.jsx(t.code,{children:`'USD'`}),`) or an `,c.jsx(t.code,{children:`Intl.NumberFormat`}),` settings object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberOnly?: boolean`}),` — If `,c.jsx(t.code,{children:`true`}),`, returns only the formatted number without the currency symbol.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`2-date-date`,children:[`2. Date (`,c.jsx(t.code,{children:`date`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Formatting dates and times via `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Preset format:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`full`}),` — Full date and time.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`datetime`}),` — Date and time (without seconds).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date`}),` — Date only.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`time`}),` — Time only.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`year-month`}),`, `,c.jsx(t.code,{children:`year`}),`, `,c.jsx(t.code,{children:`month`}),`, `,c.jsx(t.code,{children:`day`}),`, `,c.jsx(t.code,{children:`day-month`}),`, `,c.jsx(t.code,{children:`hour-minute`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.DateTimeFormatOptions`}),` — Standard `,c.jsx(t.code,{children:`Intl`}),` parameters (e.g., `,c.jsx(t.code,{children:`month: 'long'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hour24?: boolean`}),` — If `,c.jsx(t.code,{children:`true`}),`, forces 24-hour mode.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`3-name-name`,children:[`3. Name (`,c.jsx(t.code,{children:`name`}),`)`]}),`
`,c.jsx(t.p,{children:`Combines full name parts in the correct order.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastPropName?: string`}),` — Field for the last name (default is `,c.jsx(t.code,{children:`lastName`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`firstPropName?: string`}),` — Field for the first name (default is `,c.jsx(t.code,{children:`firstName`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`surname?: string`}),` — Field for the middle name/surname (default is `,c.jsx(t.code,{children:`surname`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`short?: boolean`}),` — If `,c.jsx(t.code,{children:`true`}),`, outputs the last name and initials (e.g., "Doe J.").`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`4-number-number`,children:[`4. Number (`,c.jsx(t.code,{children:`number`}),`)`]}),`
`,c.jsx(t.p,{children:`Standard number formatting with digit separation.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — `,c.jsx(t.code,{children:`Intl`}),` parameters (number of decimal places, style, etc.).`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`5-plural-plural`,children:[`5. Plural (`,c.jsx(t.code,{children:`plural`}),`)`]}),`
`,c.jsx(t.p,{children:`Choosing the correct word form depending on the number.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`words: string`}),` — Word forms via the `,c.jsx(t.code,{children:`|`}),` separator.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`For English: `,c.jsx(t.code,{children:`"apple|apples"`}),`.`]}),`
`,c.jsxs(t.li,{children:[`For Russian: `,c.jsx(t.code,{children:`"яблоко|яблока|яблок"`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.PluralRulesOptions`}),` — Pluralization rule settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Settings for formatting the number itself that is output before the word.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`6-unit-unit`,children:[`6. Unit (`,c.jsx(t.code,{children:`unit`}),`)`]}),`
`,c.jsx(t.p,{children:`Adding units of measurement (km, kg, l).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit: string | Intl.NumberFormatOptions`}),` — Unit of measurement code (e.g., `,c.jsx(t.code,{children:`'kilometer'`}),`, `,c.jsx(t.code,{children:`'kilogram'`}),`, `,c.jsx(t.code,{children:`'liter'`}),`) or `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),` object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`using-dot-notation`,children:`Using Dot Notation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = {
  'user.profile.age': { type: 'number' }
}
const data = { user: { profile: { age: 25 } } }
const formatter = new Formatters(options, data)

const result = formatter.to()
// result.userProfileAgeFormat === "25"
`})}),`
`,c.jsx(t.h3,{id:`custom-transformation`,children:`Custom Transformation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = {
  status: {
    // Custom function takes precedence over type
    transformation: (value, item) => {
       return value === 'active' ? \`✅ \${item.name} is online\` : '❌ Offline'
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};