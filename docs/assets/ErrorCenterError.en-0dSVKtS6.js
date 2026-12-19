import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterError - Error Object`}),`
`,c.jsx(n.h1,{id:`errorcentererror-class`,children:`ErrorCenterError Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterError<D = unknown>`}),` is a `,c.jsxs(n.strong,{children:[`custom `,c.jsx(n.code,{children:`Error`}),` subclass`]}),` designed for strict TypeScript error handling with `,c.jsx(n.code,{children:`ErrorCenter`}),`. It encapsulates a structured `,c.jsx(n.code,{children:`ErrorCenterCauseItem<D>`}),` payload so callers catching the exception via `,c.jsx(n.code,{children:`try / catch`}),` can safely narrow the error using `,c.jsx(n.code,{children:`instanceof`}),` and read typed metadata (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict TypeScript Typing`}),` — parameterizes `,c.jsx(n.code,{children:`details`}),` via generic `,c.jsx(n.code,{children:`<D = unknown>`}),` without `,c.jsx(n.code,{children:`any`}),` or unsafe type assertions.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Native `,c.jsx(n.code,{children:`Error`}),` & ES2022 `,c.jsx(n.code,{children:`cause`}),` Support`]}),` — extends `,c.jsx(n.code,{children:`Error`}),`, sets `,c.jsx(n.code,{children:`name = 'ErrorCenterError'`}),`, resolves `,c.jsx(n.code,{children:`message`}),` (`,c.jsx(n.code,{children:`causeItem.message ?? causeItem.code`}),`), and populates `,c.jsx(n.code,{children:`error.cause`}),` (`,c.jsx(n.code,{children:`causeItem`}),` by default or custom `,c.jsx(n.code,{children:`ErrorOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype Chain Integrity`}),` — invokes `,c.jsx(n.code,{children:`Object.setPrototypeOf(this, new.target.prototype)`}),` so `,c.jsx(n.code,{children:`instanceof`}),` works reliably across subclasses and transpiled targets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Encapsulated Data Access`}),` — stores `,c.jsx(n.code,{children:`causeItem`}),` internally and exposes typed getters for every field.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To create an error object directly, pass `,c.jsx(n.code,{children:`ErrorCenterCauseItem<D>`}),` and optional `,c.jsx(n.code,{children:`ErrorOptions`}),` to the constructor `,c.jsx(n.code,{children:`new ErrorCenterError(causeItem, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causeItem: ErrorCenterCauseItem<D>`}),` — structured error cause data (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — standard `,c.jsx(n.code,{children:`Error`}),` options (such as `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

throw new ErrorCenterError<{ userId: number }>({
  group: 'api',
  code: 'notFound',
  label: 'Resource Not Found',
  message: 'User does not exist',
  details: { userId: 42 }
})
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCauseItem(): ErrorCenterCauseItem<D>`}),` — Returns the full structured cause item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Returns the error code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetails(): D | undefined`}),` — Returns the typed additional error details payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGroup(): ErrorCenterGroup`}),` — Returns the error group identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLabel(): string | undefined`}),` — Returns the error label.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string | undefined`}),` — Returns the original error message from `,c.jsx(n.code,{children:`causeItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`errorcentercauseitemd`,children:`ErrorCenterCauseItem<D>`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — error group identifier (e.g., `,c.jsx(n.code,{children:`'api'`}),`, `,c.jsx(n.code,{children:`'auth'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — unique error code within the group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — merge priority (default `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: string`}),` — short human-readable title.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — descriptive error message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: D`}),` — strongly typed raw error payload.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsxs(n.h3,{id:`catching-and-narrowing-with-instanceof`,children:[`Catching and Narrowing with `,c.jsx(n.code,{children:`instanceof`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

try {
  // Operation that throws ErrorCenterError
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getGroup())
    console.log(error.getCode())
    console.log(error.getDetails())
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};