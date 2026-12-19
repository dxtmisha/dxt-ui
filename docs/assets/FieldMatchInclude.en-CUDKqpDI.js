import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldMatchInclude - Field Value Match Validator`}),`
`,c.jsx(n.h1,{id:`fieldmatchinclude-class`,children:`FieldMatchInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldMatchInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` validates that a field's current value matches another input element (such as password or email confirmation). It supports matching by field `,c.jsx(n.code,{children:`name`}),` / CSS selector, direct `,c.jsx(n.code,{children:`HTMLInputElement`}),` reference, or a `,c.jsx(n.code,{children:`FieldMatchItem`}),` configuration object with a custom validation message, falling back to localized text from `,c.jsx(n.code,{children:`TextInclude`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible Match Targets (`,c.jsx(n.code,{children:`FieldMatch`}),`)`]}),` — accepts a `,c.jsx(n.code,{children:`string`}),` name/selector, a direct `,c.jsx(n.code,{children:`HTMLInputElement`}),` instance, or a `,c.jsx(n.code,{children:`{ name, validationMessage }`}),` configuration object (`,c.jsx(n.code,{children:`FieldMatchItem`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Element Discrimination`}),` — distinguishes `,c.jsx(n.code,{children:`FieldMatchItem`}),` plain objects from `,c.jsx(n.code,{children:`HTMLInputElement`}),` DOM nodes so direct element references are never misinterpreted via `,c.jsx(n.code,{children:`input.name`}),` or native `,c.jsx(n.code,{children:`input.validationMessage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Localized Fallback Messages`}),` — resolves custom `,c.jsx(n.code,{children:`match.validationMessage`}),` first, then falls back safely to `,c.jsx(n.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphic`}),` — delegates DOM lookup to `,c.jsx(n.code,{children:`FieldElementInclude.findByName()`}),` and guards `,c.jsx(n.code,{children:`Element`}),` checks with `,c.jsx(n.code,{children:`typeof Element === 'undefined'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the match validator with read-only field props and lazy getters for the element, value, and optional text helpers.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (reads `,c.jsx(n.code,{children:`props.match`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: () => FieldElementInclude`}),` — Lazy getter returning the field DOM element manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Lazy getter returning the field value manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: () => TextInclude | undefined`}),` — Optional lazy getter returning localized text strings (`,c.jsx(n.code,{children:`entriesMatch`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldMatchInclude`}),` — Initialized field match validator instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldMatchInclude } from '@dxtmisha/constructor'

const match = new FieldMatchInclude(
  { match: { name: 'password', validationMessage: 'Passwords must match' } },
  () => elementItem,
  () => valueItem,
  () => textItem
)
`})}),`
`,c.jsx(n.h3,{id:`state--configuration`,children:`State & Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`props.match`}),` is truthy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSelectors(): string | HTMLInputElement | undefined`}),` — Resolves the target `,c.jsx(n.code,{children:`name`}),`/selector or direct `,c.jsx(n.code,{children:`HTMLInputElement`}),` reference from `,c.jsx(n.code,{children:`props.match`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValidationMessage(): string`}),` — Returns `,c.jsx(n.code,{children:`match.validationMessage`}),` (for `,c.jsx(n.code,{children:`FieldMatchItem`}),`), otherwise `,c.jsx(n.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`validation`,children:`Validation`}),`
`,c.jsx(n.h4,{id:`check`,children:c.jsx(n.code,{children:`check`})}),`
`,c.jsxs(n.p,{children:[`Resolves the external target input via `,c.jsx(n.code,{children:`element().findByName(selectors)`}),` and compares `,c.jsx(n.code,{children:`anyToString(input.value)`}),` with `,c.jsx(n.code,{children:`value().string`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`None.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldValidationItem | undefined`}),` — Returns an invalid `,c.jsx(n.code,{children:`FieldValidationItem`}),` (`,c.jsx(n.code,{children:`status: false`}),`, `,c.jsx(n.code,{children:`group: 'check'`}),`) when the values differ, or `,c.jsx(n.code,{children:`undefined`}),` when matching, disabled, or when the target element is absent.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const error = match.check()
if (error) {
  console.log(error.validationMessage)
}
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldmatch`,children:`FieldMatch`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | HTMLInputElement | FieldMatchItem`}),` — Supported match configuration formats.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldmatchitem`,children:`FieldMatchItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string | HTMLInputElement`}),` — Target input `,c.jsx(n.code,{children:`name`}),`, CSS selector, or direct `,c.jsx(n.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Custom error message overriding `,c.jsx(n.code,{children:`TextInclude.entriesMatch`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldMatchInclude`}),` is registered in `,c.jsx(n.code,{children:`Input`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(n.code,{children:`FieldValidationInclude`}),` as a client-side validation check:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};