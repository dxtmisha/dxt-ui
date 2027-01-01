import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useRouterList - Managing a list of links`}),`
`,c.jsx(t.h1,{id:`userouterlist`,children:c.jsx(t.code,{children:`useRouterList`})}),`
`,c.jsx(t.p,{children:`Managing a list of links for the router. Allows creating navigation menus based on data lists, automatically handling active states and transitions.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefType<ConstrBind<T>[] | undefined>`}),` — list of navigation items. Each item must contain `,c.jsx(t.code,{children:`value`}),` and `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: Ref<string> | string`}),` — initially selected item or its value. If not specified, the first item in the list is selected.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasTo?: boolean`}),` — automatically adds the `,c.jsx(t.code,{children:`to`}),` property to list items for navigation (default is `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
An object with reactive properties and control methods:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ComputedRef<T | undefined>`}),` — A computed property that returns the current active item object based on `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected: Ref<string>`}),` — A reactive reference to the value of the selected item. Allows both getting and setting the current selection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label: ComputedRef<NumberOrString>`}),` — A computed property that returns the label of the current selected item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef<ConstrBind<T>[]>`}),` — A computed list of items. If `,c.jsx(t.code,{children:`hasTo`}),` is `,c.jsx(t.code,{children:`true`}),`, each item is automatically augmented with a `,c.jsx(t.code,{children:`to`}),` property for routing integration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(name?: string): void`}),` — A method for programmatic navigation to an item by its name (`,c.jsx(t.code,{children:`value`}),`). Updates `,c.jsx(t.code,{children:`selected`}),` and performs `,c.jsx(t.code,{children:`router.push`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toMain(): void`}),` — A method for quick navigation to the first ("main") item in the `,c.jsx(t.code,{children:`list`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useRouterList } from '@dxtmisha/functional'

const menuItems = ref([
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'settings', label: 'Settings' }
])

// Initialize with 'dashboard' selected and automatic 'to' property creation
const { list, selected, to } = useRouterList(menuItems, 'dashboard', true)

// The list will contain objects with a 'to' field, for example:
// { value: 'dashboard', label: 'Dashboard', to: { name: 'dashboard' } }

// Programmatic navigation
to('settings')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};