import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useRouterList - Managing a list of links`}),`
`,c.jsx(n.h1,{id:`userouterlist`,children:c.jsx(n.code,{children:`useRouterList`})}),`
`,c.jsx(n.p,{children:`Managing a list of links for the router. Allows creating navigation menus based on data lists, automatically handling active states and transitions.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefType<ConstrBind<T>[] | undefined>`}),` — list of navigation items. Each item must contain `,c.jsx(n.code,{children:`value`}),` and `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: Ref<string> | string`}),` — initially selected item or its value. If not specified, the first item in the list is selected.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasTo?: boolean`}),` — automatically adds the `,c.jsx(n.code,{children:`to`}),` property to list items for navigation (default is `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
An object with reactive properties and control methods:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ComputedRef<T | undefined>`}),` — A computed property that returns the current active item object based on `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected: Ref<string>`}),` — A reactive reference to the value of the selected item. Allows both getting and setting the current selection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label: ComputedRef<NumberOrString>`}),` — A computed property that returns the label of the current selected item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef<ConstrBind<T>[]>`}),` — A computed list of items. If `,c.jsx(n.code,{children:`hasTo`}),` is `,c.jsx(n.code,{children:`true`}),`, each item is automatically augmented with a `,c.jsx(n.code,{children:`to`}),` property for routing integration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(name?: string): void`}),` — A method for programmatic navigation to an item by its name (`,c.jsx(n.code,{children:`value`}),`). Updates `,c.jsx(n.code,{children:`selected`}),` and performs `,c.jsx(n.code,{children:`router.push`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toMain(): void`}),` — A method for quick navigation to the first ("main") item in the `,c.jsx(n.code,{children:`list`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};