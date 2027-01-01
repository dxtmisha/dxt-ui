import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCliPrompt - CLI Prompt Serializer`}),`
`,c.jsx(t.h1,{id:`aicliprompt-class`,children:`AiCliPrompt Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCliPrompt`}),` class serializes Vercel AI SDK v4 prompt message arrays (`,c.jsx(t.code,{children:`readonly AiCliPromptMessage[]`}),`) into a clean plain-text prompt string suitable for CLI provider arguments.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single-User Unwrapping`}),` — when the prompt contains only a single `,c.jsx(t.code,{children:`User`}),` message, returns the raw message text without redundant role headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Role Formatting`}),` — formats `,c.jsx(t.code,{children:`System`}),`, `,c.jsx(t.code,{children:`User`}),`, `,c.jsx(t.code,{children:`Assistant`}),`, and `,c.jsx(t.code,{children:`Tool`}),` sections separated by blank lines while skipping empty or whitespace-only system prompts (preserving valid falsy strings such as `,c.jsx(t.code,{children:`'0'`}),` or `,c.jsx(t.code,{children:`'false'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full v4 Content Part Support`}),` — handles `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`reasoning-file`}),` (raw `,c.jsx(t.code,{children:`URL`}),` and tagged `,c.jsx(t.code,{children:`SharedV4FileData`}),` variants), `,c.jsx(t.code,{children:`tool-call`}),`, and `,c.jsx(t.code,{children:`tool-result`}),` parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Crash-Safe Serialization`}),` — safely serializes circular structures, `,c.jsx(t.code,{children:`BigInt`}),`, `,c.jsx(t.code,{children:`undefined`}),`, and null-prototype objects without throwing or mutating caller arrays.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`totext`,children:c.jsx(t.code,{children:`toText`})}),`
`,c.jsx(t.p,{children:`Converts a Vercel AI SDK v4 prompt message array into a formatted CLI prompt string.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: readonly AiCliPromptMessage[]`}),` — Ordered list of prompt messages (`,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`assistant`}),`, `,c.jsx(t.code,{children:`tool`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — Serialized prompt text (or `,c.jsx(t.code,{children:`''`}),` when no non-empty sections exist).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliPrompt } from '@dxtmisha/ai'

const serializer = new AiCliPrompt()

const text = serializer.toText([
  { role: 'system', content: 'Answer concisely.' },
  {
    role: 'user',
    content: [
      {
        type: 'file',
        mediaType: 'application/pdf',
        filename: 'spec.pdf',
        data: { type: 'url', url: new URL('https://example.com/spec.pdf') }
      },
      { type: 'text', text: 'Summarize the specification.' }
    ]
  }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};