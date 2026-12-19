import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/toAiFileParts - Convert File Items to FilePart[]`}),`
`,c.jsx(n.h1,{id:`toaifileparts`,children:c.jsx(n.code,{children:`toAiFileParts`})}),`
`,c.jsxs(n.p,{children:[`Converts a readonly list of `,c.jsx(n.code,{children:`AiFileItem`}),` entries (files or images defined by `,c.jsx(n.code,{children:`url`}),` or `,c.jsx(n.code,{children:`base64`}),`) into Vercel AI SDK `,c.jsx(n.code,{children:`FilePart[]`}),` blocks suitable for multimodal user messages.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Returns `,c.jsx(n.code,{children:`[]`}),` immediately when the input list is empty.`]}),`
`,c.jsxs(n.li,{children:[`When `,c.jsx(n.code,{children:`url`}),` is provided, trims whitespace and parses it into a `,c.jsx(n.code,{children:`URL`}),` instance. If the URL is malformed, logs the error via `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'ai-files'`}),`, `,c.jsx(n.code,{children:`code: 'invalidUrl'`}),`) and safely falls back to `,c.jsx(n.code,{children:`base64`}),` (if defined) or omits the invalid entry.`]}),`
`,c.jsxs(n.li,{children:[`When `,c.jsx(n.code,{children:`base64`}),` is defined (`,c.jsx(n.code,{children:`!== undefined`}),`), delegates to `,c.jsx(n.code,{children:`parseAiDataUrl`}),` to unwrap `,c.jsx(n.strong,{children:`RFC 2397`}),` base64 `,c.jsx(n.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),` URLs (supporting media-type parameters such as `,c.jsx(n.code,{children:`;charset=utf-8`}),`, case-insensitive `,c.jsx(n.code,{children:`data:`}),` / `,c.jsx(n.code,{children:`;base64,`}),` tokens, surrounding whitespace trimming, multiline RFC 2045 payloads, and fallback to `,c.jsx(n.code,{children:`mime`}),` when the embedded MIME is empty). Non-matching or raw strings are emitted directly as a `,c.jsx(n.code,{children:`FilePart`}),` with `,c.jsx(n.code,{children:`mime`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Attaches `,c.jsx(n.code,{children:`filename`}),` only when non-empty.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: readonly AiFileItem[]`}),` — File or image items to convert:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — MIME type of the file (e.g. `,c.jsx(n.code,{children:`'application/pdf'`}),`, `,c.jsx(n.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Optional file name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Raw base64 content or RFC 2397 base64 `,c.jsx(n.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — File URL string (preferred over `,c.jsx(n.code,{children:`base64`}),` when valid).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FilePart[]`}),` — Array of normalized Vercel AI SDK file parts (`,c.jsx(n.code,{children:`{ type: 'file', mediaType, data, filename? }`}),`).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiFileParts } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};