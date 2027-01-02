import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldPatternInclude - Field Regex Pattern Resolver`}),`
`,c.jsx(t.h1,{id:`fieldpatterninclude-class`,children:`FieldPatternInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldPatternInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` resolves the HTML `,c.jsx(t.code,{children:`pattern`}),` regular expression attribute for input fields. It prioritizes an explicitly provided `,c.jsx(t.code,{children:`props.pattern`}),` string and otherwise falls back to built-in default regex patterns for `,c.jsx(t.code,{children:`email`}),` and `,c.jsx(t.code,{children:`password`}),` field types.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Explicit Pattern Override`}),` — returns `,c.jsx(t.code,{children:`props.pattern`}),` directly whenever a non-empty custom pattern is provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Built-In Type Defaults`}),` — provides default HTML5 regex patterns for `,c.jsx(t.code,{children:`type="email"`}),` (`,c.jsx(t.code,{children:`'[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}'`}),`) and `,c.jsx(t.code,{children:`type="password"`}),` (`,c.jsx(t.code,{children:`'[^\\x00-\\x1F\\x7F]+'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype-Safe Lookup`}),` — checks own keys via `,c.jsx(t.code,{children:`hasKey()`}),` so arbitrary runtime `,c.jsx(t.code,{children:`type`}),` strings (such as `,c.jsx(t.code,{children:`'toString'`}),` or `,c.jsx(t.code,{children:`'constructor'`}),`) never leak prototype methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Stateless & SSR Isomorphic`}),` — reads reactively from `,c.jsx(t.code,{children:`Readonly<FieldAllProps>`}),` with zero DOM access or side effects.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the pattern resolver with read-only field properties.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties providing `,c.jsx(t.code,{children:`pattern`}),` and `,c.jsx(t.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldPatternInclude`}),` — Initialized pattern resolver instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldPatternInclude } from '@dxtmisha/constructor'

const patternItem = new FieldPatternInclude({ type: 'email' })
// patternItem.item === '[^@\\\\s]+@[^@\\\\s]{2,}\\\\.[\\\\w]{2,}'
`})}),`
`,c.jsx(t.h3,{id:`resolved-pattern`,children:`Resolved Pattern`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): string | undefined`}),` — Returns `,c.jsx(t.code,{children:`props.pattern`}),` if non-empty; otherwise returns the built-in pattern for `,c.jsx(t.code,{children:`props.type`}),` (`,c.jsx(t.code,{children:`'email'`}),` or `,c.jsx(t.code,{children:`'password'`}),`), or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldpatternprops`,children:`FieldPatternProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: string`}),` — Explicit HTML5 validation regular expression string.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldPatternInclude`}),` is registered in `,c.jsx(t.code,{children:`Input`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` when building `,c.jsx(t.code,{children:`<input>`}),` and native validation attributes:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type'),
        () => this.i('pattern'),
        () => this.i('inputMode')
      ]
    },
    inputMode: {
      item: FieldInputModeInclude,
      parameters: () => [this.props]
    },
    pattern: {
      item: FieldPatternInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};