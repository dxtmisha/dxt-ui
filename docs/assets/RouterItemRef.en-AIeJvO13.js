import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/RouterItemRef - Vue Router Management`}),`
`,c.jsx(n.h1,{id:`routeritemref-class`,children:`RouterItemRef Class`}),`
`,c.jsxs(n.p,{children:[`Static facade for an installed Vue Router instance stored through `,c.jsx(n.code,{children:`ServerStorage`}),`. It resolves named routes to href properties and dispatches navigation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Named links`}),` — preserves params, query, hash and router history base.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Registration`}),` — `,c.jsx(n.code,{children:`set()`}),` replaces, `,c.jsx(n.code,{children:`setOneTime()`}),` initializes only if absent.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optional router`}),` — absent registration gives undefined links or empty href props.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`rawToHref()`}),` accepts only object locations with a string `,c.jsx(n.code,{children:`name`}),`; path objects and URL strings return `,c.jsx(n.code,{children:`{}`}),`. Unknown registered route names may throw from Vue Router. `,c.jsx(n.code,{children:`push()`}),` returns `,c.jsx(n.code,{children:`void`}),` and does not expose the navigation promise; use the router directly when awaiting navigation or handling failures. Initialize request storage before SSR use.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { RouterItemRef } from '@dxtmisha/functional'
import { createMemoryHistory, createRouter } from 'vue-router'

const router = /*#__PURE__*/ createRouter({
  history: createMemoryHistory('/app/'),
  routes: [{ path: '/users/:id', name: 'user', component: { render: () => null } }]
})
RouterItemRef.set(router)
const href = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`registration`,children:`Registration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): Router | undefined`}),` — Returns the registered router; it may be absent at runtime.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`set(router: Router): void`}),` — Stores or replaces the router in the current context.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOneTime(router: Router): void`}),` — Registers the router only if no router has been stored.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`links-and-navigation`,children:`Links and navigation`}),`
`,c.jsx(n.h4,{id:`getlink`,children:c.jsx(n.code,{children:`getLink`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getLink( name: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): string | undefined`})}),`
`,c.jsxs(n.p,{children:[`Resolves a named location to `,c.jsx(n.code,{children:`router.resolve(...).href`}),`, or returns `,c.jsx(n.code,{children:`undefined`}),` without a router.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Registered route name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`params?: RouteParamsRawGeneric`}),` — Named-route parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query?: LocationQueryRaw`}),` — Route query parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: string`}),` — Route fragment including its leading #.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Requested string, or undefined when unavailable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const link = /*#__PURE__*/ RouterItemRef.getLink('user', { id: 0 }, { page: 1 }, '#details')
`})}),`
`,c.jsx(n.h4,{id:`gethref`,children:c.jsx(n.code,{children:`getHref`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getHref( name?: string, params?: RouteParamsRawGeneric, query?: LocationQueryRaw, hash?: string ): ConstrHrefProps`})}),`
`,c.jsxs(n.p,{children:[`Returns `,c.jsx(n.code,{children:`{ href }`}),` for a nonempty resolved link, otherwise `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Registered route name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`params?: RouteParamsRawGeneric`}),` — Named-route parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query?: LocationQueryRaw`}),` — Route query parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: string`}),` — Route fragment including its leading #.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrHrefProps`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.getHref('user', { id: 0 })
`})}),`
`,c.jsx(n.h4,{id:`rawtohref`,children:c.jsx(n.code,{children:`rawToHref`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`rawToHref( to?: string | RouteLocationRaw ): ConstrHrefProps`})}),`
`,c.jsx(n.p,{children:`Converts a named raw location to href props, retaining params, query and hash.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to?: string | RouteLocationRaw`}),` — Raw route location.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrHrefProps`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ RouterItemRef.rawToHref({ name: 'user', params: { id: 0 }, hash: '#details' })
`})}),`
`,c.jsx(n.h4,{id:`push`,children:c.jsx(n.code,{children:`push`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`push(to: string | RouteLocationRaw): void`})}),`
`,c.jsx(n.p,{children:`Starts router navigation when a router is registered.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | RouteLocationRaw`}),` — Raw route location.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`RouterItemRef.push({ name: 'user', params: { id: 0 } })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};