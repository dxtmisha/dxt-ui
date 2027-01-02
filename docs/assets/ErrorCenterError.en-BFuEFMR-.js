import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterError - Error Object`}),`
`,c.jsx(t.h1,{id:`errorcentererror-class`,children:`ErrorCenterError Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterError<D = unknown>`}),` is a `,c.jsxs(t.strong,{children:[`custom `,c.jsx(t.code,{children:`Error`}),` subclass`]}),` designed for strict TypeScript error handling with `,c.jsx(t.code,{children:`ErrorCenter`}),`. It encapsulates a structured `,c.jsx(t.code,{children:`ErrorCenterCauseItem<D>`}),` payload so callers catching the exception via `,c.jsx(t.code,{children:`try / catch`}),` can safely narrow the error using `,c.jsx(t.code,{children:`instanceof`}),` and read typed metadata (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict TypeScript Typing`}),` — parameterizes `,c.jsx(t.code,{children:`details`}),` via generic `,c.jsx(t.code,{children:`<D = unknown>`}),` without `,c.jsx(t.code,{children:`any`}),` or unsafe type assertions.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Native `,c.jsx(t.code,{children:`Error`}),` & ES2022 `,c.jsx(t.code,{children:`cause`}),` Support`]}),` — extends `,c.jsx(t.code,{children:`Error`}),`, sets `,c.jsx(t.code,{children:`name = 'ErrorCenterError'`}),`, resolves `,c.jsx(t.code,{children:`message`}),` (`,c.jsx(t.code,{children:`causeItem.message ?? causeItem.code`}),`), and populates `,c.jsx(t.code,{children:`error.cause`}),` (`,c.jsx(t.code,{children:`causeItem`}),` by default or custom `,c.jsx(t.code,{children:`ErrorOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype Chain Integrity`}),` — invokes `,c.jsx(t.code,{children:`Object.setPrototypeOf(this, new.target.prototype)`}),` so `,c.jsx(t.code,{children:`instanceof`}),` works reliably across subclasses and transpiled targets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Encapsulated Data Access`}),` — stores `,c.jsx(t.code,{children:`causeItem`}),` internally and exposes typed getters for every field.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create an error object directly, pass `,c.jsx(t.code,{children:`ErrorCenterCauseItem<D>`}),` and optional `,c.jsx(t.code,{children:`ErrorOptions`}),` to the constructor `,c.jsx(t.code,{children:`new ErrorCenterError(causeItem, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causeItem: ErrorCenterCauseItem<D>`}),` — structured error cause data (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — standard `,c.jsx(t.code,{children:`Error`}),` options (such as `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

throw new ErrorCenterError<{ userId: number }>({
  group: 'api',
  code: 'notFound',
  label: 'Resource Not Found',
  message: 'User does not exist',
  details: { userId: 42 }
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCauseItem(): ErrorCenterCauseItem<D>`}),` — Returns the full structured cause item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Returns the error code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetails(): D | undefined`}),` — Returns the typed additional error details payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGroup(): ErrorCenterGroup`}),` — Returns the error group identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLabel(): string | undefined`}),` — Returns the error label.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string | undefined`}),` — Returns the original error message from `,c.jsx(t.code,{children:`causeItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`errorcentercauseitemd`,children:`ErrorCenterCauseItem<D>`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — error group identifier (e.g., `,c.jsx(t.code,{children:`'api'`}),`, `,c.jsx(t.code,{children:`'auth'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — unique error code within the group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — merge priority (default `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: string`}),` — short human-readable title.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — descriptive error message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`details?: D`}),` — strongly typed raw error payload.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsxs(t.h3,{id:`catching-and-narrowing-with-instanceof`,children:[`Catching and Narrowing with `,c.jsx(t.code,{children:`instanceof`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

try {
  // Operation that throws ErrorCenterError
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getGroup())
    console.log(error.getCode())
    console.log(error.getDetails())
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};