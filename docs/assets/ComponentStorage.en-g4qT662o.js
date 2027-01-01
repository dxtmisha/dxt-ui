import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/ComponentStorage - Global Component Storage`}),`
`,c.jsx(n.h1,{id:`componentstorage-class`,children:`ComponentStorage Class`}),`
`,c.jsxs(n.p,{children:[`Static facade for storing and resolving Vue components with default properties. Uses a single shared `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` across the entire runtime (including SSR).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static interface`}),` — register and resolve components without manual instantiation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy initialization`}),` — the shared `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` is created only upon the first access via `,c.jsx(n.code,{children:`getItem()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`dxtFunctionalPlugin`}),` integration`]}),` — automatically populated when passing the `,c.jsx(n.code,{children:`components`}),` option to the application plugin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Declarative rendering`}),` — render registered components directly in Vue templates via `,c.jsx(n.code,{children:`ComponentStorageOutlet`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentStorage } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

ComponentStorage.add('button', MyButton, { class: 'btn-base' })
const resolved = /*#__PURE__*/ ComponentStorage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`retrieval-and-lookup`,children:`Retrieval and lookup`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(n.p,{children:`Retrieves a registered component by name and merges its default properties with the passed properties.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Component name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Additional properties to merge with defaults.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Component with merged properties or `,c.jsx(n.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ ComponentStorage.get('button', { disabled: true })
`})}),`
`,c.jsx(n.h4,{id:`getcomponent`,children:c.jsx(n.code,{children:`getComponent`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static getComponent< C extends Component = Component >( name: string ): C | undefined`})}),`
`,c.jsx(n.p,{children:`Retrieves only the resolved Vue component registered under the given name.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Component name.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`C | undefined`}),` — Resolved Vue component or `,c.jsx(n.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const component = /*#__PURE__*/ ComponentStorage.getComponent('button')
`})}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static has(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if a component with the specified name is registered in the storage.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Component name.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the component exists.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ ComponentStorage.has('button')
`})}),`
`,c.jsx(n.h4,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static getItem(): ComponentStorageInstance`})}),`
`,c.jsxs(n.p,{children:[`Returns the shared `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` instance.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` — Shared `,c.jsx(n.code,{children:`ComponentStorageInstance`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const instance = /*#__PURE__*/ ComponentStorage.getItem()
`})}),`
`,c.jsx(n.h3,{id:`registration`,children:`Registration`}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: ComponentStorageComponent<C>, props?: P ): void`})}),`
`,c.jsx(n.p,{children:`Registers a Vue component or lazy resolver function with optional default properties in the storage.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Component name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: ComponentStorageComponent<C>`}),` — Vue component or lazy resolver function `,c.jsx(n.code,{children:`() => C | undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Default properties for the component.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ComponentStorage.add('button', MyButton, { type: 'button' })
ComponentStorage.add('button-outline', () => ComponentStorage.getComponent('button'), { outline: true })
`})}),`
`,c.jsx(n.h4,{id:`addlist`,children:c.jsx(n.code,{children:`addList`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static addList(list: ComponentStorageList): void`})}),`
`,c.jsx(n.p,{children:`Registers a list of Vue components with their default properties in the storage.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComponentStorageList`}),` — List of component registration items.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ComponentStorage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};