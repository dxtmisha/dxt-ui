import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Loading - Global Loading`}),`
`,c.jsx(t.h1,{id:`loading-class`,children:`Loading Class`}),`
`,c.jsxs(t.p,{children:[`A static class for managing global loading state (uses `,c.jsx(t.code,{children:`LoadingInstance`}),`). Uses a counter: loading is active as long as at least one process is showing it. Notifies listeners via the custom `,c.jsx(t.code,{children:`ui-loading`}),` event.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nesting Counter`}),` — multiple parallel `,c.jsx(t.code,{children:`show()`}),` calls are handled correctly: loading hides only after the same number of `,c.jsx(t.code,{children:`hide()`}),` calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Event`}),` — when state changes, a `,c.jsx(t.code,{children:`ui-loading`}),` event is dispatched on the `,c.jsx(t.code,{children:`window`}),` object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Listener Registration`}),` — subscribe to state changes from any component via `,c.jsx(t.code,{children:`registrationEvent`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`state-management`,children:`State Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if loading is active (counter > 0).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): number`}),` — returns the current counter value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): LoadingInstance`}),` — returns a request-isolated instance of `,c.jsx(t.code,{children:`LoadingInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`show(): void`}),` — increments the counter by 1, notifies listeners.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hide(): void`}),` — decrements the counter by 1. Ignored if counter is already 0.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`event-subscription`,children:`Event Subscription`}),`
`,c.jsx(t.h3,{id:`registrationevent`,children:c.jsx(t.code,{children:`registrationEvent`})}),`
`,c.jsxs(t.p,{children:[`Registers a listener for loading state changes. Works through the native `,c.jsx(t.code,{children:`ui-loading`}),` event on the `,c.jsx(t.code,{children:`window`}),` object.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — handler function receiving `,c.jsx(t.code,{children:`event.detail.loading: boolean`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — optional DOM element trigger: the listener automatically stops when the element is removed from the DOM.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`unregistrationevent`,children:c.jsx(t.code,{children:`unregistrationEvent`})}),`
`,c.jsxs(t.p,{children:[`Unregisters a listener previously added via `,c.jsx(t.code,{children:`registrationEvent`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — the handler function used during registration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — the DOM element used during registration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`loadinginstance`,children:`LoadingInstance`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LoadingInstance`}),` class can be used to create a separate instance for tracking loading.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Loading } from '@dxtmisha/functional-basic'

Loading.registrationEvent((event) => {
  console.log('Loading:', event.detail.loading) // true or false
})

Loading.show()  // counter = 1
Loading.show()  // counter = 2
Loading.hide()  // counter = 1
Loading.hide()  // counter = 0 → event: { loading: false }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};