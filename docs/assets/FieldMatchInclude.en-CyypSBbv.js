import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldMatchInclude - Field Value Match Validator`}),`
`,c.jsx(t.h1,{id:`fieldmatchinclude-class`,children:`FieldMatchInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldMatchInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` validates that a field's current value matches another input element (such as password or email confirmation). It supports matching by field `,c.jsx(t.code,{children:`name`}),` / CSS selector, direct `,c.jsx(t.code,{children:`HTMLInputElement`}),` reference, or a `,c.jsx(t.code,{children:`FieldMatchItem`}),` configuration object with a custom validation message, falling back to localized text from `,c.jsx(t.code,{children:`TextInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible Match Targets (`,c.jsx(t.code,{children:`FieldMatch`}),`)`]}),` — accepts a `,c.jsx(t.code,{children:`string`}),` name/selector, a direct `,c.jsx(t.code,{children:`HTMLInputElement`}),` instance, or a `,c.jsx(t.code,{children:`{ name, validationMessage }`}),` configuration object (`,c.jsx(t.code,{children:`FieldMatchItem`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Element Discrimination`}),` — distinguishes `,c.jsx(t.code,{children:`FieldMatchItem`}),` plain objects from `,c.jsx(t.code,{children:`HTMLInputElement`}),` DOM nodes so direct element references are never misinterpreted via `,c.jsx(t.code,{children:`input.name`}),` or native `,c.jsx(t.code,{children:`input.validationMessage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Localized Fallback Messages`}),` — resolves custom `,c.jsx(t.code,{children:`match.validationMessage`}),` first, then falls back safely to `,c.jsx(t.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphic`}),` — delegates DOM lookup to `,c.jsx(t.code,{children:`FieldElementInclude.findByName()`}),` and guards `,c.jsx(t.code,{children:`Element`}),` checks with `,c.jsx(t.code,{children:`typeof Element === 'undefined'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the match validator with read-only field props and lazy getters for the element, value, and optional text helpers.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (reads `,c.jsx(t.code,{children:`props.match`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: () => FieldElementInclude`}),` — Lazy getter returning the field DOM element manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Lazy getter returning the field value manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: () => TextInclude | undefined`}),` — Optional lazy getter returning localized text strings (`,c.jsx(t.code,{children:`entriesMatch`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldMatchInclude`}),` — Initialized field match validator instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldMatchInclude } from '@dxtmisha/constructor'

const match = new FieldMatchInclude(
  { match: { name: 'password', validationMessage: 'Passwords must match' } },
  () => elementItem,
  () => valueItem,
  () => textItem
)
`})}),`
`,c.jsx(t.h3,{id:`state--configuration`,children:`State & Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`props.match`}),` is truthy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSelectors(): string | HTMLInputElement | undefined`}),` — Resolves the target `,c.jsx(t.code,{children:`name`}),`/selector or direct `,c.jsx(t.code,{children:`HTMLInputElement`}),` reference from `,c.jsx(t.code,{children:`props.match`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValidationMessage(): string`}),` — Returns `,c.jsx(t.code,{children:`match.validationMessage`}),` (for `,c.jsx(t.code,{children:`FieldMatchItem`}),`), otherwise `,c.jsx(t.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`validation`,children:`Validation`}),`
`,c.jsx(t.h4,{id:`check`,children:c.jsx(t.code,{children:`check`})}),`
`,c.jsxs(t.p,{children:[`Resolves the external target input via `,c.jsx(t.code,{children:`element().findByName(selectors)`}),` and compares `,c.jsx(t.code,{children:`anyToString(input.value)`}),` with `,c.jsx(t.code,{children:`value().string`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`None.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldValidationItem | undefined`}),` — Returns an invalid `,c.jsx(t.code,{children:`FieldValidationItem`}),` (`,c.jsx(t.code,{children:`status: false`}),`, `,c.jsx(t.code,{children:`group: 'check'`}),`) when the values differ, or `,c.jsx(t.code,{children:`undefined`}),` when matching, disabled, or when the target element is absent.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const error = match.check()
if (error) {
  console.log(error.validationMessage)
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldmatch`,children:`FieldMatch`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | HTMLInputElement | FieldMatchItem`}),` — Supported match configuration formats.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldmatchitem`,children:`FieldMatchItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string | HTMLInputElement`}),` — Target input `,c.jsx(t.code,{children:`name`}),`, CSS selector, or direct `,c.jsx(t.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Custom error message overriding `,c.jsx(t.code,{children:`TextInclude.entriesMatch`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldMatchInclude`}),` is registered in `,c.jsx(t.code,{children:`Input`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(t.code,{children:`FieldValidationInclude`}),` as a client-side validation check:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldElementInclude,
  FieldMatchInclude,
  FieldValidationInclude,
  FieldValueInclude,
  TextInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [this.props, this.element]
    },
    match: {
      item: FieldMatchInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        () => this.i('value'),
        () => this.i('text')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code'),
        () => this.i('match'),
        this.isMounted
      ]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};