import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/# About the Library`}),`
`,c.jsx(n.h1,{id:`dxtmishanitro-basic`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`@dxtmisha/nitro-basic`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` is a foundational utility library designed for building robust Server-Side Rendering (SSR) applications using Vue 3 and Nitro. It provides a set of tools for state synchronization between server and client, routing management, and simplifying the SSR application development process.`]}),`
`,c.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(n.p,{children:`To start using the library, install it via npm:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/nitro-basic
`})}),`
`,c.jsx(n.h2,{id:`what-is-this-library-for`,children:`What is this library for?`}),`
`,c.jsx(n.p,{children:`Developing applications with SSR (Server-Side Rendering) requires special attention to detail: from isolating states for different users on the server to preventing hydration mismatches on the client.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` handles routine tasks for configuring the Nitro and Vue environment, providing a unified mechanism for initializing storages, API clients, and routing. It serves as a bridge between the powerful capabilities of Nitro and the reactivity of Vue 3.`]}),`
`,c.jsx(n.h2,{id:`whats-inside`,children:`What's inside?`}),`
`,c.jsx(n.p,{children:`The library includes tools to solve key SSR tasks:`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Environment Initialization`}),` — the `,c.jsx(n.code,{children:`uiCreateServerApp`}),` and `,c.jsx(n.code,{children:`uiCreateClientApp`}),` functions provide a standardized way to launch the application in different environments, automatically configuring the necessary plugins and services.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`State and Storage Management`}),` — tools for working with server storage (`,c.jsx(n.code,{children:`initServerStorage`}),`) and cookies (`,c.jsx(n.code,{children:`initCookieStorage`}),`). They ensure that data received on the server is accessible to Vue components via the `,c.jsx(n.code,{children:`provide/inject`}),` mechanism.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Routing Synchronization`}),` — utilities for creating and initializing the router (`,c.jsx(n.code,{children:`uiCreateSsrRouter`}),`, `,c.jsx(n.code,{children:`initServerRouter`}),`), which ensure correct URL navigation on the server side and smooth handover to the client.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Data Hydration`}),` — automatic generation of JSON scripts (`,c.jsx(n.code,{children:`initScriptsJson`}),`) to transfer `,c.jsx(n.code,{children:`ServerStorage`}),` state and `,c.jsx(n.code,{children:`Api`}),` data from the server to the client, eliminating redundant API requests during page load.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API Integration`}),` — means for configuring request headers and origin, allowing the use of absolute URLs during server-side calls and maintaining authorization via cookie forwarding.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Nitro Plugins`}),` — ready-made functions to extend Nitro's capabilities, such as server-side API response caching.`]}),`
`,c.jsx(n.h2,{id:`who-is-it-for`,children:`Who is it for?`}),`
`,c.jsx(n.p,{children:`The library is designed for developers building their solutions on the Vue 3 + Nitro stack (or Nuxt-like architectures) who need low-level but flexible tools to manage the lifecycle of an SSR application.`}),`
`,c.jsx(n.h2,{id:`principles`,children:`Principles`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Safety`}),` — all tools are designed to eliminate data leaks between requests from different users.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Seamless Hydration`}),` — minimizing differences between server and client states.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Modularity`}),` — the ability to use both comprehensive application creation functions and individual atomic initialization utilities.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Integration`}),` — deep compatibility with the `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` ecosystem.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};