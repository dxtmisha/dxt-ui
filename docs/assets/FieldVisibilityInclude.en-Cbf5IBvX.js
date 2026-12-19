import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldVisibilityInclude - Password Visibility Manager`}),`
`,c.jsx(n.h1,{id:`fieldvisibilityinclude-class`,children:`FieldVisibilityInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` manages the reactive password visibility state for input field components. It provides an isolated boolean flag (`,c.jsx(n.code,{children:`item`}),`) initialized to `,c.jsx(n.code,{children:`false`}),` (hidden by default) and a chainable `,c.jsx(n.code,{children:`toggle()`}),` action used by `,c.jsx(n.code,{children:`InputPassword`}),` and `,c.jsx(n.code,{children:`FieldTypeInclude`}),` to reveal or mask password values.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fail-Closed Default State`}),` — initializes `,c.jsx(n.code,{children:`item`}),` (`,c.jsx(n.code,{children:`Ref<boolean>`}),`) to `,c.jsx(n.code,{children:`false`}),`, keeping password inputs masked until explicitly toggled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vue 3 Reactivity`}),` — exposes `,c.jsx(n.code,{children:`readonly item`}),` as a Vue `,c.jsx(n.code,{children:`Ref<boolean>`}),` so computed properties such as `,c.jsx(n.code,{children:`FieldTypeInclude.item`}),` and `,c.jsx(n.code,{children:`InputPassword.icon`}),` react automatically.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable Action API`}),` — `,c.jsx(n.code,{children:`toggle()`}),` flips the visibility flag and returns `,c.jsx(n.code,{children:`this`}),` for fluent chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe & Isolated`}),` — stores no module-level shared state and accesses no browser globals, ensuring clean per-request isolation during SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<boolean>`}),` — Reactive visibility flag (`,c.jsx(n.code,{children:`false`}),` = hidden/masked, `,c.jsx(n.code,{children:`true`}),` = visible/revealed).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsxs(n.p,{children:[`Toggles the password visibility state between `,c.jsx(n.code,{children:`false`}),` and `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),`
None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude({ type: 'password' }, () => visibility)

fieldType.item // 'password'

visibility.toggle()
fieldType.item // 'text'

visibility.toggle()
fieldType.item // 'password'
`})}),`
`,c.jsx(n.h2,{id:`integration-architecture`,children:`Integration Architecture`}),`
`,c.jsxs(n.p,{children:[`In `,c.jsx(n.code,{children:`Input`}),` and custom field orchestrators, `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` is registered in `,c.jsx(n.code,{children:`constructorItems`}),` and injected into both `,c.jsx(n.code,{children:`FieldTypeInclude`}),` (to switch the `,c.jsx(n.code,{children:`<input>`}),` type between `,c.jsx(n.code,{children:`'password'`}),` and `,c.jsx(n.code,{children:`'text'`}),`) and `,c.jsx(n.code,{children:`InputPassword`}),` (to render the toggle icon and handle click actions):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};