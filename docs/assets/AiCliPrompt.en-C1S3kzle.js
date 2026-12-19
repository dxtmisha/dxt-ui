import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCliPrompt - CLI Prompt Serializer`}),`
`,c.jsx(n.h1,{id:`aicliprompt-class`,children:`AiCliPrompt Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCliPrompt`}),` class serializes Vercel AI SDK v4 prompt message arrays (`,c.jsx(n.code,{children:`readonly AiCliPromptMessage[]`}),`) into a clean plain-text prompt string suitable for CLI provider arguments.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single-User Unwrapping`}),` — when the prompt contains only a single `,c.jsx(n.code,{children:`User`}),` message, returns the raw message text without redundant role headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Role Formatting`}),` — formats `,c.jsx(n.code,{children:`System`}),`, `,c.jsx(n.code,{children:`User`}),`, `,c.jsx(n.code,{children:`Assistant`}),`, and `,c.jsx(n.code,{children:`Tool`}),` sections separated by blank lines while skipping empty or whitespace-only system prompts (preserving valid falsy strings such as `,c.jsx(n.code,{children:`'0'`}),` or `,c.jsx(n.code,{children:`'false'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full v4 Content Part Support`}),` — handles `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`reasoning-file`}),` (raw `,c.jsx(n.code,{children:`URL`}),` and tagged `,c.jsx(n.code,{children:`SharedV4FileData`}),` variants), `,c.jsx(n.code,{children:`tool-call`}),`, and `,c.jsx(n.code,{children:`tool-result`}),` parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Crash-Safe Serialization`}),` — safely serializes circular structures, `,c.jsx(n.code,{children:`BigInt`}),`, `,c.jsx(n.code,{children:`undefined`}),`, and null-prototype objects without throwing or mutating caller arrays.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`totext`,children:c.jsx(n.code,{children:`toText`})}),`
`,c.jsx(n.p,{children:`Converts a Vercel AI SDK v4 prompt message array into a formatted CLI prompt string.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: readonly AiCliPromptMessage[]`}),` — Ordered list of prompt messages (`,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`assistant`}),`, `,c.jsx(n.code,{children:`tool`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Serialized prompt text (or `,c.jsx(n.code,{children:`''`}),` when no non-empty sections exist).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliPrompt } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};