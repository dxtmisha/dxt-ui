import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/parseAiDataUrl - Parse Base64 Data URL`}),`
`,c.jsx(t.h1,{id:`parseaidataurl`,children:c.jsx(t.code,{children:`parseAiDataUrl`})}),`
`,c.jsxs(t.p,{children:[`Parses an RFC 2397 base64 `,c.jsx(t.code,{children:`data:`}),` URL (`,c.jsx(t.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),`) into its extracted MIME type and raw base64 payload. Returns `,c.jsx(t.code,{children:`undefined`}),` when the input is not a valid non-empty base64 data URL.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Trims leading and trailing whitespace from the input string and exits early with `,c.jsx(t.code,{children:`undefined`}),` if empty.`]}),`
`,c.jsxs(t.li,{children:[`Matches the `,c.jsx(t.code,{children:`data:`}),` scheme and `,c.jsx(t.code,{children:`;base64,`}),` marker `,c.jsx(t.strong,{children:`case-insensitively`}),` (`,c.jsx(t.code,{children:`DATA:`}),`, `,c.jsx(t.code,{children:`;BASE64,`}),`), allowing optional RFC 2397 media-type parameters (such as `,c.jsx(t.code,{children:`;charset=utf-8`}),`) before `,c.jsx(t.code,{children:`;base64,`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Preserves `,c.jsx(t.strong,{children:`multiline RFC 2045`}),` base64 payloads (`,c.jsx(t.code,{children:`\\r\\n`}),` / `,c.jsx(t.code,{children:`\\n`}),`) while trimming leading/trailing whitespace around the payload; returns `,c.jsx(t.code,{children:`undefined`}),` if the payload is empty or whitespace-only.`]}),`
`,c.jsxs(t.li,{children:[`Trims the extracted MIME type and omits the `,c.jsx(t.code,{children:`mime`}),` property completely when the MIME segment is empty or whitespace-only (e.g., `,c.jsx(t.code,{children:`data:;base64,...`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Candidate data URL string to parse.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiParsedDataUrl | undefined`}),` — Parsed components object or `,c.jsx(t.code,{children:`undefined`}),` if the string does not match a valid non-empty base64 data URL:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — Extracted MIME type if present and non-empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — Raw base64 payload without the `,c.jsx(t.code,{children:`data:`}),` URL prefix.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { parseAiDataUrl } from '@dxtmisha/ai'

parseAiDataUrl('data:image/png;base64,iVBORw0KGgo=')
// { mime: 'image/png', base64: 'iVBORw0KGgo=' }

parseAiDataUrl('data:text/plain;charset=utf-8;base64,SGVsbG8=')
// { mime: 'text/plain', base64: 'SGVsbG8=' }

parseAiDataUrl('data:;base64,SGVsbG8=')
// { base64: 'SGVsbG8=' }

parseAiDataUrl('https://example.com/image.png')
// undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};