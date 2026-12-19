import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/Formatters - Data Formatting Utility`}),`
`,c.jsx(n.h1,{id:`formatters-class`,children:`Formatters Class`}),`
`,c.jsxs(n.p,{children:[`A specialized class for formatting data lists based on a provided configuration. It serves as a bridge between raw data and localized, human-readable strings, utilizing the `,c.jsx(n.code,{children:`GeoIntl`}),` singleton for consistent formatting across different locales.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Declarative Configuration`}),` — Define formatting rules once and apply them to the entire dataset.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Support for Multiple Types`}),` — Built-in support for currencies, dates, names, numbers, plurals, and units.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Transformations`}),` — The ability to provide your own functions for unique formatting needs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Typing`}),` — Full TypeScript support for items, parameters, and resulting formatted lists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Key Generation`}),` — Automatically adds formatted values to items with the `,c.jsx(n.code,{children:`Format`}),` suffix (e.g., `,c.jsx(n.code,{children:`price`}),` becomes `,c.jsx(n.code,{children:`priceFormat`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the constructor `,c.jsx(n.code,{children:`Formatters(options, list)`}),`.`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Options extends FormattersOptionsList`}),` — type of formatting parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`List extends FormattersListProp`}),` — type of input data (array or single item).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Item extends FormattersItemProp<List>`}),` — type of a single item in the list.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Options`}),` — formatting parameters for each column/property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: List`}),` — initial data list for formatting.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Formatters } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`processing`,children:`Processing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(): FormattersReturn<List, Options>`}),` — Returns a new array for array input and a new object for a single item. If no input is set, the result is `,c.jsx(n.code,{children:`undefined`}),`. An empty input array returns `,c.jsx(n.code,{children:`[]`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list?: List): this`}),` — Updates the data for formatting. Supports chaining.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Checks if data is set for processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isArray(): boolean`}),` — Whether the current data is an array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length(): number`}),` — Returns the count of records in the list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): FormattersList<Item>`}),` — Returns the current list as an array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): Options`}),` — Returns the current formatting configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`formatting-types-and-parameters`,children:`Formatting Types and Parameters`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FormattersOptionsList`}),` configuration is a dictionary where keys correspond to property names in the data (dot notation `,c.jsx(n.code,{children:`path.to.prop`}),` is supported), and values are `,c.jsx(n.code,{children:`FormattersOptionsItem`}),` objects.`]}),`
`,c.jsxs(n.p,{children:[`Generated field names use `,c.jsx(n.code,{children:`toCamelCase`}),` before appending `,c.jsx(n.code,{children:`Format`}),`. For example, `,c.jsx(n.code,{children:`created_at`}),` produces `,c.jsx(n.code,{children:`createdAtFormat`}),` at runtime. TypeScript's `,c.jsx(n.code,{children:`FormattersKey`}),` only accounts for dot separators and infers `,c.jsx(n.code,{children:`created_atFormat`}),` for this example.`]}),`
`,c.jsxs(n.h3,{id:`general-structure-of-formattersoptionsitem`,children:[`General Structure of `,c.jsx(n.code,{children:`FormattersOptionsItem`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: FormattersType`}),` — Formatter type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (value, item, options) => string`}),` — Custom transformation function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Options`}),` — Parameter object, the structure of which depends on the selected `,c.jsx(n.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`detailed-type-description`,children:`Detailed Type Description`}),`
`,c.jsxs(n.h4,{id:`1-currency-currency`,children:[`1. Currency (`,c.jsx(n.code,{children:`currency`}),`)`]}),`
`,c.jsx(n.p,{children:`Used for localized display of monetary values.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyPropName?: string`}),` — Property name in the item from which the currency code is taken (default is `,c.jsx(n.code,{children:`currency`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: string | Intl.NumberFormatOptions`}),` — You can pass a fixed code (e.g., `,c.jsx(n.code,{children:`'USD'`}),`) or an `,c.jsx(n.code,{children:`Intl.NumberFormat`}),` settings object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly?: boolean`}),` — If `,c.jsx(n.code,{children:`true`}),`, returns only the formatted number without the currency symbol.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`2-date-date`,children:[`2. Date (`,c.jsx(n.code,{children:`date`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Formatting dates and times via `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Preset format:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`full`}),` — Full date and time.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`datetime`}),` — Date and time (without seconds).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date`}),` — Date only.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`time`}),` — Time only.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`year-month`}),`, `,c.jsx(n.code,{children:`year`}),`, `,c.jsx(n.code,{children:`month`}),`, `,c.jsx(n.code,{children:`day`}),`, `,c.jsx(n.code,{children:`day-month`}),`, `,c.jsx(n.code,{children:`hour-minute`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.DateTimeFormatOptions`}),` — Standard `,c.jsx(n.code,{children:`Intl`}),` parameters (e.g., `,c.jsx(n.code,{children:`month: 'long'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — If `,c.jsx(n.code,{children:`true`}),`, forces 24-hour mode.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`3-name-name`,children:[`3. Name (`,c.jsx(n.code,{children:`name`}),`)`]}),`
`,c.jsx(n.p,{children:`Combines full name parts in the correct order.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastPropName?: string`}),` — Field for the last name (default is `,c.jsx(n.code,{children:`lastName`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`firstPropName?: string`}),` — Field for the first name (default is `,c.jsx(n.code,{children:`firstName`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`surname?: string`}),` — Field for the middle name/surname (default is `,c.jsx(n.code,{children:`surname`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`short?: boolean`}),` — If `,c.jsx(n.code,{children:`true`}),`, outputs the last name and initials (e.g., "Doe J.").`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`4-number-number`,children:[`4. Number (`,c.jsx(n.code,{children:`number`}),`)`]}),`
`,c.jsx(n.p,{children:`Standard number formatting with digit separation.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — `,c.jsx(n.code,{children:`Intl`}),` parameters (number of decimal places, style, etc.).`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`5-plural-plural`,children:[`5. Plural (`,c.jsx(n.code,{children:`plural`}),`)`]}),`
`,c.jsx(n.p,{children:`Choosing the correct word form depending on the number.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Word forms via the `,c.jsx(n.code,{children:`|`}),` separator.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`For English: `,c.jsx(n.code,{children:`"apple|apples"`}),`.`]}),`
`,c.jsxs(n.li,{children:[`For Russian: `,c.jsx(n.code,{children:`"яблоко|яблока|яблок"`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.PluralRulesOptions`}),` — Pluralization rule settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Settings for formatting the number itself that is output before the word.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`6-unit-unit`,children:[`6. Unit (`,c.jsx(n.code,{children:`unit`}),`)`]}),`
`,c.jsx(n.p,{children:`Adding units of measurement (km, kg, l).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: string | Intl.NumberFormatOptions`}),` — Unit of measurement code (e.g., `,c.jsx(n.code,{children:`'kilometer'`}),`, `,c.jsx(n.code,{children:`'kilogram'`}),`, `,c.jsx(n.code,{children:`'liter'`}),`) or `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),` object.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`using-dot-notation`,children:`Using Dot Notation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = {
  'user.profile.age': { type: 'number' }
}
const data = { user: { profile: { age: 25 } } }
const formatter = new Formatters(options, data)

const result = formatter.to()
// result.userProfileAgeFormat === "25"
`})}),`
`,c.jsx(n.h3,{id:`custom-transformation`,children:`Custom Transformation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = {
  status: {
    // Custom function takes precedence over type
    transformation: (value, item) => {
       return value === 'active' ? \`✅ \${item.name} is online\` : '❌ Offline'
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};