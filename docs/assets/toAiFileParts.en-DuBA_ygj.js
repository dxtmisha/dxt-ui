import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/toAiFileParts - Convert File Items to FilePart[]`}),`
`,c.jsx(t.h1,{id:`toaifileparts`,children:c.jsx(t.code,{children:`toAiFileParts`})}),`
`,c.jsxs(t.p,{children:[`Converts a readonly list of `,c.jsx(t.code,{children:`AiFileItem`}),` entries (files or images defined by `,c.jsx(t.code,{children:`url`}),` or `,c.jsx(t.code,{children:`base64`}),`) into Vercel AI SDK `,c.jsx(t.code,{children:`FilePart[]`}),` blocks suitable for multimodal user messages.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Returns `,c.jsx(t.code,{children:`[]`}),` immediately when the input list is empty.`]}),`
`,c.jsxs(t.li,{children:[`When `,c.jsx(t.code,{children:`url`}),` is provided, trims whitespace and parses it into a `,c.jsx(t.code,{children:`URL`}),` instance. If the URL is malformed, logs the error via `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'ai-files'`}),`, `,c.jsx(t.code,{children:`code: 'invalidUrl'`}),`) and safely falls back to `,c.jsx(t.code,{children:`base64`}),` (if defined) or omits the invalid entry.`]}),`
`,c.jsxs(t.li,{children:[`When `,c.jsx(t.code,{children:`base64`}),` is defined (`,c.jsx(t.code,{children:`!== undefined`}),`), delegates to `,c.jsx(t.code,{children:`parseAiDataUrl`}),` to unwrap `,c.jsx(t.strong,{children:`RFC 2397`}),` base64 `,c.jsx(t.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),` URLs (supporting media-type parameters such as `,c.jsx(t.code,{children:`;charset=utf-8`}),`, case-insensitive `,c.jsx(t.code,{children:`data:`}),` / `,c.jsx(t.code,{children:`;base64,`}),` tokens, surrounding whitespace trimming, multiline RFC 2045 payloads, and fallback to `,c.jsx(t.code,{children:`mime`}),` when the embedded MIME is empty). Non-matching or raw strings are emitted directly as a `,c.jsx(t.code,{children:`FilePart`}),` with `,c.jsx(t.code,{children:`mime`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Attaches `,c.jsx(t.code,{children:`filename`}),` only when non-empty.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: readonly AiFileItem[]`}),` — File or image items to convert:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — MIME type of the file (e.g. `,c.jsx(t.code,{children:`'application/pdf'`}),`, `,c.jsx(t.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Optional file name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Raw base64 content or RFC 2397 base64 `,c.jsx(t.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — File URL string (preferred over `,c.jsx(t.code,{children:`base64`}),` when valid).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FilePart[]`}),` — Array of normalized Vercel AI SDK file parts (`,c.jsx(t.code,{children:`{ type: 'file', mediaType, data, filename? }`}),`).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiFileParts } from '@dxtmisha/ai'

const parts = toAiFileParts([
  { mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' },
  { mime: 'application/octet-stream', base64: 'data:text/plain;charset=utf-8;base64,SGVsbG8=' },
  { mime: 'text/plain', url: 'https://example.com/notes.txt' }
])

// [
//   { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'JVBERi0xLjQ=' },
//   { type: 'file', mediaType: 'text/plain', data: 'SGVsbG8=' },
//   { type: 'file', mediaType: 'text/plain', data: URL('https://example.com/notes.txt') }
// ]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};