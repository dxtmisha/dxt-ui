import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/Loading - Global Loading`}),`
`,c.jsx(n.h1,{id:`loading-class`,children:`Loading Class`}),`
`,c.jsxs(n.p,{children:[`A static class for managing global loading state (uses `,c.jsx(n.code,{children:`LoadingInstance`}),`). Uses a counter: loading is active as long as at least one process is showing it. Notifies listeners via the custom `,c.jsx(n.code,{children:`ui-loading`}),` event.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nesting Counter`}),` — multiple parallel `,c.jsx(n.code,{children:`show()`}),` calls are handled correctly: loading hides only after the same number of `,c.jsx(n.code,{children:`hide()`}),` calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Event`}),` — when state changes, a `,c.jsx(n.code,{children:`ui-loading`}),` event is dispatched on the `,c.jsx(n.code,{children:`window`}),` object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Listener Registration`}),` — subscribe to state changes from any component via `,c.jsx(n.code,{children:`registrationEvent`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`state-management`,children:`State Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if loading is active (counter > 0).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): number`}),` — returns the current counter value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): LoadingInstance`}),` — returns a request-isolated instance of `,c.jsx(n.code,{children:`LoadingInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`show(): void`}),` — increments the counter by 1, notifies listeners.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hide(): void`}),` — decrements the counter by 1. Ignored if counter is already 0.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`event-subscription`,children:`Event Subscription`}),`
`,c.jsx(n.h3,{id:`registrationevent`,children:c.jsx(n.code,{children:`registrationEvent`})}),`
`,c.jsxs(n.p,{children:[`Registers a listener for loading state changes. Works through the native `,c.jsx(n.code,{children:`ui-loading`}),` event on the `,c.jsx(n.code,{children:`window`}),` object.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — handler function receiving `,c.jsx(n.code,{children:`event.detail.loading: boolean`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — optional DOM element trigger: the listener automatically stops when the element is removed from the DOM.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`unregistrationevent`,children:c.jsx(n.code,{children:`unregistrationEvent`})}),`
`,c.jsxs(n.p,{children:[`Unregisters a listener previously added via `,c.jsx(n.code,{children:`registrationEvent`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — the handler function used during registration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — the DOM element used during registration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`loadinginstance`,children:`LoadingInstance`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LoadingInstance`}),` class can be used to create a separate instance for tracking loading.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Loading } from '@dxtmisha/functional-basic'

Loading.registrationEvent((event) => {
  console.log('Loading:', event.detail.loading) // true or false
})

Loading.show()  // counter = 1
Loading.show()  // counter = 2
Loading.hide()  // counter = 1
Loading.hide()  // counter = 0 → event: { loading: false }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};