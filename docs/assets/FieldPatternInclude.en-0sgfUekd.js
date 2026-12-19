import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldPatternInclude - Field Regex Pattern Resolver`}),`
`,c.jsx(n.h1,{id:`fieldpatterninclude-class`,children:`FieldPatternInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldPatternInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` resolves the HTML `,c.jsx(n.code,{children:`pattern`}),` regular expression attribute for input fields. It prioritizes an explicitly provided `,c.jsx(n.code,{children:`props.pattern`}),` string and otherwise falls back to built-in default regex patterns for `,c.jsx(n.code,{children:`email`}),` and `,c.jsx(n.code,{children:`password`}),` field types.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit Pattern Override`}),` — returns `,c.jsx(n.code,{children:`props.pattern`}),` directly whenever a non-empty custom pattern is provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Built-In Type Defaults`}),` — provides default HTML5 regex patterns for `,c.jsx(n.code,{children:`type="email"`}),` (`,c.jsx(n.code,{children:`'[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}'`}),`) and `,c.jsx(n.code,{children:`type="password"`}),` (`,c.jsx(n.code,{children:`'[^\\x00-\\x1F\\x7F]+'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype-Safe Lookup`}),` — checks own keys via `,c.jsx(n.code,{children:`hasKey()`}),` so arbitrary runtime `,c.jsx(n.code,{children:`type`}),` strings (such as `,c.jsx(n.code,{children:`'toString'`}),` or `,c.jsx(n.code,{children:`'constructor'`}),`) never leak prototype methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Stateless & SSR Isomorphic`}),` — reads reactively from `,c.jsx(n.code,{children:`Readonly<FieldAllProps>`}),` with zero DOM access or side effects.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the pattern resolver with read-only field properties.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties providing `,c.jsx(n.code,{children:`pattern`}),` and `,c.jsx(n.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldPatternInclude`}),` — Initialized pattern resolver instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldPatternInclude } from '@dxtmisha/constructor'

const patternItem = new FieldPatternInclude({ type: 'email' })
// patternItem.item === '[^@\\\\s]+@[^@\\\\s]{2,}\\\\.[\\\\w]{2,}'
`})}),`
`,c.jsx(n.h3,{id:`resolved-pattern`,children:`Resolved Pattern`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): string | undefined`}),` — Returns `,c.jsx(n.code,{children:`props.pattern`}),` if non-empty; otherwise returns the built-in pattern for `,c.jsx(n.code,{children:`props.type`}),` (`,c.jsx(n.code,{children:`'email'`}),` or `,c.jsx(n.code,{children:`'password'`}),`), or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldpatternprops`,children:`FieldPatternProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: string`}),` — Explicit HTML5 validation regular expression string.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldPatternInclude`}),` is registered in `,c.jsx(n.code,{children:`Input`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` when building `,c.jsx(n.code,{children:`<input>`}),` and native validation attributes:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};