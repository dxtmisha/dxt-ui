import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Functions/isDangerousProtocol - Detect dangerous URL protocols`}),`
`,c.jsx(n.h1,{id:`isdangerousprotocol`,children:c.jsx(n.code,{children:`isDangerousProtocol`})}),`
`,c.jsxs(n.p,{children:[`A security utility function that detects dangerous executable URL schemes (such as `,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, and `,c.jsx(n.code,{children:`vbscript:`}),`) to prevent Cross-Site Scripting (XSS) and protocol injection vulnerabilities in links, user inputs, and social media profile handlers.`]}),`
`,c.jsx(n.h2,{id:`security--evasion-protection`,children:`Security & Evasion Protection`}),`
`,c.jsxs(n.p,{children:[`Attackers often obfuscate dangerous protocols using evasion techniques that browsers normalize prior to script execution. `,c.jsx(n.code,{children:`isDangerousProtocol`}),` reliably neutralizes these bypass vectors:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Whitespace Stripping:`}),` Removes leading ASCII spaces, tabs, newlines, and Unicode whitespace separators (such as Non-Breaking Space `,c.jsx(n.code,{children:`\\u00A0`}),`, Ideographic Space `,c.jsx(n.code,{children:`\\u3000`}),`, En/Em Quads, Math Space, and Line/Paragraph separators).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Control Character Filtering:`}),` Ignores ASCII C0 control codes (`,c.jsx(n.code,{children:`0x00–0x1F`}),`, including null bytes `,c.jsx(n.code,{children:`\\0`}),`, tabs, and carriage returns), `,c.jsx(n.code,{children:`DEL`}),` (`,c.jsx(n.code,{children:`0x7F`}),`), and C1 control characters (`,c.jsx(n.code,{children:`0x80–0x9F`}),`) anywhere inside the scheme.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unicode Zero-Width Evasion:`}),` Detects and ignores invisible zero-width formatting characters (Zero-Width Space `,c.jsx(n.code,{children:`\\u200B`}),`, Zero-Width Non-Joiner `,c.jsx(n.code,{children:`\\u200C`}),`, Zero-Width Joiner `,c.jsx(n.code,{children:`\\u200D`}),`, Word Joiner `,c.jsx(n.code,{children:`\\u2060`}),`, and Byte Order Mark `,c.jsx(n.code,{children:`\\uFEFF`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DoS & ReDoS Resilience:`}),` Operates with a bounded scheme length buffer (`,c.jsx(n.code,{children:`MAX_PROTOCOL_SCHEME_LENGTH = 15`}),`), ensuring $O(1)$ runtime and eliminating full-string memory allocations even when processing multi-megabyte payloads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optimized Early Exit:`}),` Bypasses regular expression execution entirely for strings without a colon `,c.jsx(n.code,{children:`:`}),`, optimizing performance for standard handles and usernames.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — The value to inspect (string, URL, username, or arbitrary runtime input).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the value contains a dangerous executable scheme (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, or `,c.jsx(n.code,{children:`vbscript:`}),`), and `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isDangerousProtocol } from '@dxtmisha/media'

// Direct dangerous protocol URLs
isDangerousProtocol('javascript:alert(1)') // true
isDangerousProtocol('data:text/html,<script>alert(1)<\/script>') // true
isDangerousProtocol('vbscript:msgbox(1)') // true

// Obfuscated and evasion attempts
isDangerousProtocol('   javascript:alert(1)') // true (leading spaces)
isDangerousProtocol('\\u00A0javascript:alert(1)') // true (Unicode NBSP)
isDangerousProtocol('java\\0script:alert(1)') // true (embedded null byte)
isDangerousProtocol('j\\u200Ba\\uFEFFv\\u2060ascript:alert(1)') // true (zero-width characters)
isDangerousProtocol('JAVASCRIPT:void(0)') // true (case-insensitive)

// Safe standard protocols, domains, and usernames
isDangerousProtocol('https://github.com/dxtmisha') // false
isDangerousProtocol('mailto:support@example.com') // false
isDangerousProtocol('tel:+1234567890') // false
isDangerousProtocol('dxtmisha') // false
isDangerousProtocol('@dxtmisha') // false
isDangerousProtocol('/path/to/resource') // false

// Non-string or nullish runtime values
isDangerousProtocol(undefined) // false
isDangerousProtocol(null) // false
isDangerousProtocol(12345) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};