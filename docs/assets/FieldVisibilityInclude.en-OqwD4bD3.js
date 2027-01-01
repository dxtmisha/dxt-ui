import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldVisibilityInclude - Password Visibility Manager`}),`
`,c.jsx(t.h1,{id:`fieldvisibilityinclude-class`,children:`FieldVisibilityInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` manages the reactive password visibility state for input field components. It provides an isolated boolean flag (`,c.jsx(t.code,{children:`item`}),`) initialized to `,c.jsx(t.code,{children:`false`}),` (hidden by default) and a chainable `,c.jsx(t.code,{children:`toggle()`}),` action used by `,c.jsx(t.code,{children:`InputPassword`}),` and `,c.jsx(t.code,{children:`FieldTypeInclude`}),` to reveal or mask password values.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fail-Closed Default State`}),` — initializes `,c.jsx(t.code,{children:`item`}),` (`,c.jsx(t.code,{children:`Ref<boolean>`}),`) to `,c.jsx(t.code,{children:`false`}),`, keeping password inputs masked until explicitly toggled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vue 3 Reactivity`}),` — exposes `,c.jsx(t.code,{children:`readonly item`}),` as a Vue `,c.jsx(t.code,{children:`Ref<boolean>`}),` so computed properties such as `,c.jsx(t.code,{children:`FieldTypeInclude.item`}),` and `,c.jsx(t.code,{children:`InputPassword.icon`}),` react automatically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable Action API`}),` — `,c.jsx(t.code,{children:`toggle()`}),` flips the visibility flag and returns `,c.jsx(t.code,{children:`this`}),` for fluent chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-Safe & Isolated`}),` — stores no module-level shared state and accesses no browser globals, ensuring clean per-request isolation during SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<boolean>`}),` — Reactive visibility flag (`,c.jsx(t.code,{children:`false`}),` = hidden/masked, `,c.jsx(t.code,{children:`true`}),` = visible/revealed).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsxs(t.p,{children:[`Toggles the password visibility state between `,c.jsx(t.code,{children:`false`}),` and `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),`
None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude({ type: 'password' }, () => visibility)

fieldType.item // 'password'

visibility.toggle()
fieldType.item // 'text'

visibility.toggle()
fieldType.item // 'password'
`})}),`
`,c.jsx(t.h2,{id:`integration-architecture`,children:`Integration Architecture`}),`
`,c.jsxs(t.p,{children:[`In `,c.jsx(t.code,{children:`Input`}),` and custom field orchestrators, `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` is registered in `,c.jsx(t.code,{children:`constructorItems`}),` and injected into both `,c.jsx(t.code,{children:`FieldTypeInclude`}),` (to switch the `,c.jsx(t.code,{children:`<input>`}),` type between `,c.jsx(t.code,{children:`'password'`}),` and `,c.jsx(t.code,{children:`'text'`}),`) and `,c.jsx(t.code,{children:`InputPassword`}),` (to render the toggle icon and handle click actions):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

export class CustomPasswordInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    type: {
      item: FieldTypeInclude,
      parameters: () => [
        this.props,
        () => this.i('visibility')
      ]
    },
    visibility: {
      item: FieldVisibilityInclude
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};