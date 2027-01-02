import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/ComponentStorage - Global Component Storage`}),`
`,c.jsx(t.h1,{id:`componentstorage-class`,children:`ComponentStorage Class`}),`
`,c.jsxs(t.p,{children:[`Static facade for storing and resolving Vue components with default properties. Uses a single shared `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` across the entire runtime (including SSR).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static interface`}),` — register and resolve components without manual instantiation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy initialization`}),` — the shared `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` is created only upon the first access via `,c.jsx(t.code,{children:`getItem()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`dxtFunctionalPlugin`}),` integration`]}),` — automatically populated when passing the `,c.jsx(t.code,{children:`components`}),` option to the application plugin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Declarative rendering`}),` — render registered components directly in Vue templates via `,c.jsx(t.code,{children:`ComponentStorageOutlet`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentStorage } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

ComponentStorage.add('button', MyButton, { class: 'btn-base' })
const resolved = /*#__PURE__*/ ComponentStorage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`retrieval-and-lookup`,children:`Retrieval and lookup`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(t.p,{children:`Retrieves a registered component by name and merges its default properties with the passed properties.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Component name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Additional properties to merge with defaults.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Component with merged properties or `,c.jsx(t.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ ComponentStorage.get('button', { disabled: true })
`})}),`
`,c.jsx(t.h4,{id:`getcomponent`,children:c.jsx(t.code,{children:`getComponent`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static getComponent< C extends Component = Component >( name: string ): C | undefined`})}),`
`,c.jsx(t.p,{children:`Retrieves only the resolved Vue component registered under the given name.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Component name.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`C | undefined`}),` — Resolved Vue component or `,c.jsx(t.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const component = /*#__PURE__*/ ComponentStorage.getComponent('button')
`})}),`
`,c.jsx(t.h4,{id:`has`,children:c.jsx(t.code,{children:`has`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static has(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if a component with the specified name is registered in the storage.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Component name.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the component exists.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ ComponentStorage.has('button')
`})}),`
`,c.jsx(t.h4,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static getItem(): ComponentStorageInstance`})}),`
`,c.jsxs(t.p,{children:[`Returns the shared `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` instance.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` — Shared `,c.jsx(t.code,{children:`ComponentStorageInstance`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const instance = /*#__PURE__*/ ComponentStorage.getItem()
`})}),`
`,c.jsx(t.h3,{id:`registration`,children:`Registration`}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: ComponentStorageComponent<C>, props?: P ): void`})}),`
`,c.jsx(t.p,{children:`Registers a Vue component or lazy resolver function with optional default properties in the storage.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Component name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: ComponentStorageComponent<C>`}),` — Vue component or lazy resolver function `,c.jsx(t.code,{children:`() => C | undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Default properties for the component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ComponentStorage.add('button', MyButton, { type: 'button' })
ComponentStorage.add('button-outline', () => ComponentStorage.getComponent('button'), { outline: true })
`})}),`
`,c.jsx(t.h4,{id:`addlist`,children:c.jsx(t.code,{children:`addList`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static addList(list: ComponentStorageList): void`})}),`
`,c.jsx(t.p,{children:`Registers a list of Vue components with their default properties in the storage.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComponentStorageList`}),` — List of component registration items.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ComponentStorage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};