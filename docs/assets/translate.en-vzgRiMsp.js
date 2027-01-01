import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/4. Translation`}),`
`,c.jsx(t.h1,{id:`translation`,children:`Translation`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Translate`}),` class is a centralized system for managing multi-language content. It supports automatic fetching of missing keys via an API, caching, variable interpolation, and a multi-level fallback system.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Translate } from '@dxtmisha/functional-basic'

// 1. API Configuration (default is /api/translate)
Translate.setUrl('/api/v1/dictionary')

// 2. Retrieving translation (Async)
// If the key is not in cache, it will be automatically requested from the server
const text = await Translate.get('welcome_message', { name: 'Admin' })

// 3. Synchronous retrieval (from cache)
const label = Translate.getSync('save_button')
`})}),`
`,c.jsx(t.h2,{id:`interpolation`,children:`Interpolation`}),`
`,c.jsxs(t.p,{children:[`The class supports a flexible insertion system via the `,c.jsx(t.code,{children:`applyTemplate`}),` function. You can use named keys, positional markers, or functional wrappers.`]}),`
`,c.jsx(t.h3,{id:`keys-and-markers`,children:`Keys and Markers`}),`
`,c.jsxs(t.p,{children:[`Both curly `,c.jsx(t.code,{children:`{}`}),` and square `,c.jsx(t.code,{children:`[]`}),` brackets are supported for named keys, along with `,c.jsx(t.code,{children:`%`}),` markers for sequential arguments.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// 1. Named keys (object)
// Text: "Hello, {name}!"
await Translate.get('hi', { name: 'Alex' }) // Hello, Alex!

// 2. Positional markers (array)
// Text: "File %d of %e"
Translate.getSync('status', false, ['1', '10']) // File 1 of 10
// %d — 1st element, %e — 2nd, %f — 3rd, and so on.
`})}),`
`,c.jsx(t.h3,{id:`tagging-wrappers`,children:`Tagging (Wrappers)`}),`
`,c.jsxs(t.p,{children:[`Allows wrapping text in HTML tags or additional components. The text inside the tag is injected into the `,c.jsx(t.code,{children:`{content}`}),` variable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Text: "{link}Read more{/link} in the source."
const replacement = { 
  link: '<a href="/news">{content}</a>' 
}
Translate.getSync('more', false, replacement)
// <a href="/news">Read more</a> in the source.
`})}),`
`,c.jsx(t.h2,{id:`data-management`,children:`Data Management`}),`
`,c.jsx(t.p,{children:`You can manually add translations to the registry, which is useful for static constants or initialization from local files.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Adding a list of translations
Translate.addSync({
  'en-button_ok': 'Ok',
  'en-button_cancel': 'Cancel'
})

// Batch pre-loading keys from the server
await Translate.add(['title', 'description', 'footer_text'])
`})}),`
`,c.jsx(t.h2,{id:`search-hierarchy`,children:`Search Hierarchy`}),`
`,c.jsx(t.p,{children:`When looking up a translation, the system follows a strict order:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Current locale (e.g., `,c.jsx(t.code,{children:`en-US-key`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Current language (`,c.jsx(t.code,{children:`en-key`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Global prefix (`,c.jsx(t.code,{children:`global-key`}),`)`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};