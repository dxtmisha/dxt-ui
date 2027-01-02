import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/RouterItemRef - Vue Router Management`}),`
`,c.jsx(t.h1,{id:`routeritemref-class`,children:`RouterItemRef Class`}),`
`,c.jsxs(t.p,{children:[`Static facade for an installed Vue Router instance stored through `,c.jsx(t.code,{children:`ServerStorage`}),`. It resolves named routes to href properties and dispatches navigation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Named links`}),` — preserves params, query, hash and router history base.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Registration`}),` — `,c.jsx(t.code,{children:`set()`}),` replaces, `,c.jsx(t.code,{children:`setOneTime()`}),` initializes only if absent.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optional router`}),` — absent registration gives undefined links or empty href props.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`rawToHref()`}),` accepts only object locations with a string `,c.jsx(t.code,{children:`name`}),`; path objects and URL strings return `,c.jsx(t.code,{children:`{}`}),`. Unknown registered route names may throw from Vue Router. `,c.jsx(t.code,{children:`push()`}),` returns `,c.jsx(t.code,{children:`void`}),` and does not expose the navigation promise; use the router directly when awaiting navigation or handling failures. Initialize request storage before SSR use.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { RouterItemRef } from '@dxtmisha/functional'
import { createMemoryHistory, createRouter } from 'vue-router'

const router = /*#__PURE__*/ createRouter({
  history: createMemoryHistory('/app/'),
  routes: [{ path: '/users/:id', name: 'user', component: { render: () => null } }]
})
RouterItemRef.set(router)
const href = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`registration`,children:`Registration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): Router | undefined`}),` — Returns the registered router; it may be absent at runtime.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`set(router: Router): void`}),` — Stores or replaces the router in the current context.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOneTime(router: Router): void`}),` — Registers the router only if no router has been stored.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`links-and-navigation`,children:`Links and navigation`}),`
`,c.jsx(t.h4,{id:`getlink`,children:c.jsx(t.code,{children:`getLink`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getLink( name: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): string | undefined`})}),`
`,c.jsxs(t.p,{children:[`Resolves a named location to `,c.jsx(t.code,{children:`router.resolve(...).href`}),`, or returns `,c.jsx(t.code,{children:`undefined`}),` without a router.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Registered route name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`params?: RouteParamsRawGeneric`}),` — Named-route parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query?: LocationQueryRaw`}),` — Route query parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: string`}),` — Route fragment including its leading #.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Requested string, or undefined when unavailable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const link = /*#__PURE__*/ RouterItemRef.getLink('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(t.h4,{id:`gethref`,children:c.jsx(t.code,{children:`getHref`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getHref( name?: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): ConstrHrefProps`})}),`
`,c.jsxs(t.p,{children:[`Returns `,c.jsx(t.code,{children:`{ href }`}),` for a nonempty resolved link, otherwise `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Registered route name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`params?: RouteParamsRawGeneric`}),` — Named-route parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query?: LocationQueryRaw`}),` — Route query parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: string`}),` — Route fragment including its leading #.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrHrefProps`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 })
`})}),`
`,c.jsx(t.h4,{id:`rawtohref`,children:c.jsx(t.code,{children:`rawToHref`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`rawToHref( to?: string | RouteLocationRaw ): ConstrHrefProps`})}),`
`,c.jsx(t.p,{children:`Converts a named raw location to href props, retaining params, query and hash.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to?: string | RouteLocationRaw`}),` — Raw route location.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrHrefProps`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.rawToHref({ name: 'user', params: { id: 0 }, hash: '#details' })
`})}),`
`,c.jsx(t.h4,{id:`push`,children:c.jsx(t.code,{children:`push`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`push(to: string | RouteLocationRaw): void`})}),`
`,c.jsx(t.p,{children:`Starts router navigation when a router is registered.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | RouteLocationRaw`}),` — Raw route location.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`RouterItemRef.push({ name: 'user', params: { id: 0 } })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};