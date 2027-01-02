import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/5. Datetime`}),`
`,c.jsx(t.h1,{id:`datetime`,children:`Datetime`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Datetime`}),` class is an advanced tool for date manipulation, navigation, and localized formatting. It extends the standard `,c.jsx(t.code,{children:`Date`}),` object by adding smart movement methods (by days, weeks, months) and seamless integration with the internationalization system.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Initialization (from string, number, or Date object)
const date = new Datetime('2024-03-21')

// 2. Localized formatting
date.locale()           // '03/21/2024' (depends on Geo)
date.localeMonth('long') // 'March'

// 3. Get timezone info
date.getTimeZone() // '+03:00'
`})}),`
`,c.jsx(t.h2,{id:`manipulation-and-offsets`,children:`Manipulation and Offsets`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`moveBy...`}),` methods allow you to modify the date relative to its current value. All methods support method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const date = new Datetime()

// Move 2 years forward and 1 month back
date.moveByYear(2).moveByMonth(-1)

// Set specific values
date.setDay(15).setHour(12)
`})}),`
`,c.jsx(t.h2,{id:`navigation`,children:`Navigation`}),`
`,c.jsx(t.p,{children:`Specialized methods for quick navigation to period boundaries (start of month, next week, etc.).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const date = new Datetime()

// Move to the first day of the current month
date.moveDayFirst()

// Move to the first day of the next month
date.moveMonthNext()

// Move to the first day of the week (locale-aware)
date.moveWeekdayFirst()
`})}),`
`,c.jsx(t.h2,{id:`cloning-immutability`,children:`Cloning (Immutability)`}),`
`,c.jsxs(t.p,{children:[`If you need to derive a modified date without changing the original object, use the `,c.jsx(t.code,{children:`clone...`}),` methods.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const start = new Datetime()
const nextMonth = start.cloneMonthNext() // A new Datetime object

console.log(start.locale())     // Today
console.log(nextMonth.locale()) // +1 month
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};