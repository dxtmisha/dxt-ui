import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/2. API Hooks`}),`
`,c.jsx(t.h1,{id:`api-hooks`,children:`API Hooks`}),`
`,c.jsxs(t.p,{children:[`A set of tools for efficient backend interaction, fully integrated with `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`features`,children:`Features`}),`
`,c.jsxs(t.p,{children:[`The main task of these tools is to automate routine operations: tracking loading states (`,c.jsx(t.code,{children:`loading`}),`), handling errors, and synchronizing data across different parts of the interface. All hooks support reactive parameters, allowing for the creation of dynamic requests that automatically update when input filters or paths change.`]}),`
`,c.jsx(t.h2,{id:`available-tools`,children:`Available Tools`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiRef`}),` — Reactive data retrieval (GET) with automatic execution and storage in a `,c.jsx(t.code,{children:`ref`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiAsyncRef`}),` — Asynchronous version of `,c.jsx(t.code,{children:`useApiRef`}),` for immediate initialization (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiRequest`}),` — Base hook for manual execution of any HTTP requests (returns the `,c.jsx(t.code,{children:`send`}),` method).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiPost / Put / Delete`}),` — Specialized wrappers for mutations (create, update, delete).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiManagementRef`}),` — A comprehensive orchestrator combining GET requests, search, formatting, and mutations into a single cycle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiManagementAsyncRef`}),` — Asynchronous orchestrator for immediate initialization (SSR).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-work-with-them`,children:`How to Work with Them`}),`
`,c.jsxs(t.p,{children:[`For simple data display, using `,c.jsx(t.code,{children:`useApiRef`}),` is sufficient. You don't need to manually call a load function — the request is executed automatically as soon as you access the `,c.jsx(t.code,{children:`data`}),` property. If the API path is a reactive ref, the hook will track its changes and load new data by itself.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiRef } from '@dxtmisha/functional'

// Data will load automatically when accessing 'data'
const { data, loading } = useApiRef('api/profile')
`})}),`
`,c.jsxs(t.p,{children:[`If you need to perform an action on an event (e.g., saving a form), mutation hooks are used. They return a `,c.jsx(t.code,{children:`send`}),` method that can be called in an event handler, and a `,c.jsx(t.code,{children:`loading`}),` flag to disable buttons.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiPost } from '@dxtmisha/functional'

const { send, loading } = useApiPost({ path: 'api/save' })

const onSave = async () => {
  await send({ data: { name: 'Dxt' } })
}
`})}),`
`,c.jsx(t.h2,{id:`useapimanagementref`,children:`useApiManagementRef`}),`
`,c.jsxs(t.p,{children:[`The most powerful approach is using `,c.jsx(t.code,{children:`useApiManagementRef`}),`. It acts as a full hub for managing data in complex interfaces (like tables). It links the GET request with mutations: as soon as you successfully execute `,c.jsx(t.code,{children:`sendDelete`}),` or `,c.jsx(t.code,{children:`sendPost`}),`, the orchestrator automatically calls `,c.jsx(t.code,{children:`reset()`}),` for the main list, and the data on the screen updates automatically.`]}),`
`,c.jsx(t.h3,{id:`key-capabilities`,children:`Key Capabilities:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automation`}),`: Full synchronization between data reading and modification.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Integration`}),`: Includes search (`,c.jsx(t.code,{children:`useSearchRef`}),`) and formatting (`,c.jsx(t.code,{children:`useFormattersRef`}),`) functionality.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Skeleton`}),`: Support for placeholders during loading to prevent layout shifts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexibility`}),`: Configuration of individual paths and transformations for each request type (GET, POST, PUT, DELETE).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useApiManagementRef } from '@dxtmisha/functional'

const search = ref('')
const { 
  list, 
  sendPost, 
  sendDelete 
} = useApiManagementRef(
  { path: 'api/items' },      // Listen to GET
  undefined,                  // Formatters
  { columns: ['name'], value: search }, // Live search
  { path: 'api/items/add' },  // POST setup
  undefined,
  { path: 'api/items/delete' } // DELETE setup
)

// After calling sendDelete(), the main 'list' will update AUTOMATICALLY!
`})}),`
`,c.jsx(t.h2,{id:`error-handling`,children:`Error Handling`}),`
`,c.jsx(t.p,{children:`The API hooks use a contract-based error management system. Instead of manually handling every response status in your components, you define a "base" of expected errors and let the system resolve them automatically.`}),`
`,c.jsx(t.h3,{id:`workflow`,children:`Workflow:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Define a Contract (`,c.jsx(t.code,{children:`errorContract`}),`)`]}),`: You pass a list of potential error patterns (a contract) to the hook. This serves as a database of errors you want to handle specifically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Matching`}),`: When a request fails (status ≥ 400), the system compares the response against your contract. It matches based on:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`HTTP Status`}),`: e.g., `,c.jsx(t.code,{children:`404`}),` or `,c.jsx(t.code,{children:`500`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Error Code`}),`: A specific string code extracted from the JSON response body (e.g., `,c.jsx(t.code,{children:`'USER_NOT_FOUND'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`URL Pattern`}),`: Specific endpoints or patterns (RegExp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Validation`}),`: A function that returns `,c.jsx(t.code,{children:`true`}),` if the response matches the error.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Resolution`}),`: If a match is found, the system populates the reactive `,c.jsx(t.code,{children:`errorItem`}),` property with structured data, including the localized message and the resolved error code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`UI Implementation`}),`: In your component, you simply use the `,c.jsx(t.code,{children:`errorItem`}),` to display messages or toggle UI states, confident that the matching logic is handled centrally.`]}),`
`]}),`
`,c.jsx(t.p,{children:`This system ensures that your components remain clean and focused on display logic, while error identification remains declarative and reusable.`}),`
`,c.jsx(t.h2,{id:`server-side-rendering-ssr`,children:`Server-Side Rendering (SSR)`}),`
`,c.jsxs(t.p,{children:[`All API hooks are designed with `,c.jsx(t.strong,{children:`Server-Side Rendering (SSR)`}),` support in mind. To ensure data is pre-fetched on the server before the page is sent to the client, you have two options:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Async Versions`}),`: Use `,c.jsx(t.code,{children:`useApiAsyncRef`}),` or `,c.jsx(t.code,{children:`useApiManagementAsyncRef`}),`. These hooks automatically call `,c.jsx(t.code,{children:`initSsr()`}),` upon creation, ensuring the request is executed during server-side rendering.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Manual `,c.jsx(t.code,{children:`initSsr()`})]}),`: For standard hooks (like `,c.jsx(t.code,{children:`useApiRef`}),`), you must explicitly call the `,c.jsx(t.code,{children:`.initSsr()`}),` method inside the component's `,c.jsx(t.code,{children:`setup()`}),` block.`]}),`
`]}),`
`,c.jsx(t.p,{children:`This prevents "content flickering" (where users see empty states or skeletons followed by data loading on the client) and improves SEO by providing fully populated HTML from the server.`}),`
`,c.jsx(t.p,{children:`This architecture allows you to describe data logic declaratively, focusing on request configuration rather than manual management of loading states and list updates.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};