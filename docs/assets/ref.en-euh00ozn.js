import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/5. Reactive Classes (Ref)`}),`
`,c.jsx(t.h1,{id:`reactive-classes-ref`,children:`Reactive Classes (Ref)`}),`
`,c.jsxs(t.p,{children:[`Reactive versions of basic classes are created for seamless integration with the `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`features`,children:`Features`}),`
`,c.jsxs(t.p,{children:[`The core idea is that the class itself monitors input data changes and provides ready-to-use `,c.jsx(t.code,{children:`ComputedRef`}),` for templates. This eliminates the need to manually recalculate values when the locale or input variables change.`]}),`
`,c.jsx(t.h2,{id:`available-classes`,children:`Available Classes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoRef`}),` — Management of global locale (country, language) and its reactive state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DatetimeRef`}),` — Reactive date manipulation, formatting, and time component calculation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoIntlRef`}),` — Reactive formatting of numbers, currencies, lists, and relative time.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`EventRef`}),` — Event listener management with automatic binding to reactive elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoFlagRef`}),` — Reactive retrieval of country flag links and state lists.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-work-with-them`,children:`How to Work with Them`}),`
`,c.jsxs(t.p,{children:[`Unlike the basic classes from `,c.jsx(t.code,{children:`functional-basic`}),`, which work with direct values, classes with the `,c.jsx(t.code,{children:`Ref`}),` suffix accept both raw data and `,c.jsx(t.code,{children:`ref`}),` as input. Internally, they set up listeners (`,c.jsx(t.code,{children:`watch`}),`) such that any change to the source automatically updates all dependent computed properties.`]}),`
`,c.jsxs(t.p,{children:[`Global application state is managed via the static `,c.jsx(t.code,{children:`GeoRef`}),` class. Its methods return reactive data about the current country and language, and calling `,c.jsx(t.code,{children:`GeoRef.set()`}),` instantly updates formatting across all other classes, such as `,c.jsx(t.code,{children:`GeoIntlRef`}),` or `,c.jsx(t.code,{children:`DatetimeRef`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { GeoRef, DatetimeRef, GeoIntlRef } from '@dxtmisha/functional'

// 1. Global management (GeoRef)
const country = GeoRef.getCountry() // Always up-to-date country code

// 2. Reactive date wrapper (DatetimeRef)
const dateRaw = ref('2024-03-21')
const date = new DatetimeRef(dateRaw)
const displayDate = date.locale() // Automatically updates when dateRaw or locale changes

// 3. On-the-fly formatting (GeoIntlRef)
const price = ref(12500)
const intl = new GeoIntlRef()
const displayPrice = intl.currency(price, 'USD')
`})}),`
`,c.jsxs(t.p,{children:[`The same approach is used in `,c.jsx(t.code,{children:`EventRef`}),` for handling events. If the target element (`,c.jsx(t.code,{children:`ref`}),`) changes or temporarily becomes `,c.jsx(t.code,{children:`null`}),`, the class will automatically re-attach listeners once the element reappears in the DOM. You don't need to track element lifecycles manually — just pass a reference to the object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { EventRef } from '@dxtmisha/functional'

const buttonRef = ref(null)

// The listener will find the button itself once Vue binds it to buttonRef
new EventRef(buttonRef, null, 'click', () => {
  console.log('Click handled reactively')
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};