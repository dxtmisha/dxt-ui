import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/parseAiDataUrl - Parse Base64 Data URL`}),`
`,c.jsx(n.h1,{id:`parseaidataurl`,children:c.jsx(n.code,{children:`parseAiDataUrl`})}),`
`,c.jsxs(n.p,{children:[`Parses an RFC 2397 base64 `,c.jsx(n.code,{children:`data:`}),` URL (`,c.jsx(n.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),`) into its extracted MIME type and raw base64 payload. Returns `,c.jsx(n.code,{children:`undefined`}),` when the input is not a valid non-empty base64 data URL.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Trims leading and trailing whitespace from the input string and exits early with `,c.jsx(n.code,{children:`undefined`}),` if empty.`]}),`
`,c.jsxs(n.li,{children:[`Matches the `,c.jsx(n.code,{children:`data:`}),` scheme and `,c.jsx(n.code,{children:`;base64,`}),` marker `,c.jsx(n.strong,{children:`case-insensitively`}),` (`,c.jsx(n.code,{children:`DATA:`}),`, `,c.jsx(n.code,{children:`;BASE64,`}),`), allowing optional RFC 2397 media-type parameters (such as `,c.jsx(n.code,{children:`;charset=utf-8`}),`) before `,c.jsx(n.code,{children:`;base64,`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Preserves `,c.jsx(n.strong,{children:`multiline RFC 2045`}),` base64 payloads (`,c.jsx(n.code,{children:`\\r\\n`}),` / `,c.jsx(n.code,{children:`\\n`}),`) while trimming leading/trailing whitespace around the payload; returns `,c.jsx(n.code,{children:`undefined`}),` if the payload is empty or whitespace-only.`]}),`
`,c.jsxs(n.li,{children:[`Trims the extracted MIME type and omits the `,c.jsx(n.code,{children:`mime`}),` property completely when the MIME segment is empty or whitespace-only (e.g., `,c.jsx(n.code,{children:`data:;base64,...`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Candidate data URL string to parse.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiParsedDataUrl | undefined`}),` — Parsed components object or `,c.jsx(n.code,{children:`undefined`}),` if the string does not match a valid non-empty base64 data URL:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — Extracted MIME type if present and non-empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — Raw base64 payload without the `,c.jsx(n.code,{children:`data:`}),` URL prefix.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { parseAiDataUrl } from '@dxtmisha/ai'

parseAiDataUrl('data:image/png;base64,iVBORw0KGgo=')
// { mime: 'image/png', base64: 'iVBORw0KGgo=' }

parseAiDataUrl('data:text/plain;charset=utf-8;base64,SGVsbG8=')
// { mime: 'text/plain', base64: 'SGVsbG8=' }

parseAiDataUrl('data:;base64,SGVsbG8=')
// { base64: 'SGVsbG8=' }

parseAiDataUrl('https://example.com/image.png')
// undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};