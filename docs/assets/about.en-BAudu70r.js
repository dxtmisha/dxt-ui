import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/# About the Library`}),`
`,c.jsx(t.h1,{id:`dxtmishanitro-basic`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`@dxtmisha/nitro-basic`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` is a foundational utility library designed for building robust Server-Side Rendering (SSR) applications using Vue 3 and Nitro. It provides a set of tools for state synchronization between server and client, routing management, and simplifying the SSR application development process.`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(t.p,{children:`To start using the library, install it via npm:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/nitro-basic
`})}),`
`,c.jsx(t.h2,{id:`what-is-this-library-for`,children:`What is this library for?`}),`
`,c.jsx(t.p,{children:`Developing applications with SSR (Server-Side Rendering) requires special attention to detail: from isolating states for different users on the server to preventing hydration mismatches on the client.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` handles routine tasks for configuring the Nitro and Vue environment, providing a unified mechanism for initializing storages, API clients, and routing. It serves as a bridge between the powerful capabilities of Nitro and the reactivity of Vue 3.`]}),`
`,c.jsx(t.h2,{id:`whats-inside`,children:`What's inside?`}),`
`,c.jsx(t.p,{children:`The library includes tools to solve key SSR tasks:`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Environment Initialization`}),` — the `,c.jsx(t.code,{children:`uiCreateServerApp`}),` and `,c.jsx(t.code,{children:`uiCreateClientApp`}),` functions provide a standardized way to launch the application in different environments, automatically configuring the necessary plugins and services.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`State and Storage Management`}),` — tools for working with server storage (`,c.jsx(t.code,{children:`initServerStorage`}),`) and cookies (`,c.jsx(t.code,{children:`initCookieStorage`}),`). They ensure that data received on the server is accessible to Vue components via the `,c.jsx(t.code,{children:`provide/inject`}),` mechanism.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Routing Synchronization`}),` — utilities for creating and initializing the router (`,c.jsx(t.code,{children:`uiCreateSsrRouter`}),`, `,c.jsx(t.code,{children:`initServerRouter`}),`), which ensure correct URL navigation on the server side and smooth handover to the client.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Data Hydration`}),` — automatic generation of JSON scripts (`,c.jsx(t.code,{children:`initScriptsJson`}),`) to transfer `,c.jsx(t.code,{children:`ServerStorage`}),` state and `,c.jsx(t.code,{children:`Api`}),` data from the server to the client, eliminating redundant API requests during page load.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API Integration`}),` — means for configuring request headers and origin, allowing the use of absolute URLs during server-side calls and maintaining authorization via cookie forwarding.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Nitro Plugins`}),` — ready-made functions to extend Nitro's capabilities, such as server-side API response caching.`]}),`
`,c.jsx(t.h2,{id:`who-is-it-for`,children:`Who is it for?`}),`
`,c.jsx(t.p,{children:`The library is designed for developers building their solutions on the Vue 3 + Nitro stack (or Nuxt-like architectures) who need low-level but flexible tools to manage the lifecycle of an SSR application.`}),`
`,c.jsx(t.h2,{id:`principles`,children:`Principles`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Safety`}),` — all tools are designed to eliminate data leaks between requests from different users.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Seamless Hydration`}),` — minimizing differences between server and client states.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Modularity`}),` — the ability to use both comprehensive application creation functions and individual atomic initialization utilities.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Integration`}),` — deep compatibility with the `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` ecosystem.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};