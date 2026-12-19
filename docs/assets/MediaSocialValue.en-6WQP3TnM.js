import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Classes/MediaSocialValue - Social Profile URL Parser and Handle Extractor`}),`
`,c.jsx(n.h1,{id:`mediasocialvalue-class`,children:`MediaSocialValue Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaSocialValue`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` designed for parsing social network profile URLs and user inputs, removing query parameters, hashes, protocols, prefixes, and suffixes to extract clean platform handles and usernames across 35+ supported platforms.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Handle Extraction`}),` — removes domains, protocol schemes, www prefixes, ports, and trailing slashes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Query & Hash Sanitization`}),` — automatically strips URL query parameters and anchor fragments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Protocol Injection Defense`}),` — immediately blocks dangerous URL schemes (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`) returning an empty string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Platform Normalization`}),` — leverages platform-specific regex patterns (`,c.jsx(n.code,{children:`prefixClear`}),`) and custom profile suffixes (`,c.jsx(n.code,{children:`suffix`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static & Isomorphic`}),` — pure functions with zero runtime dependencies, 100% SSR-safe, and fully tree-shakeable.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Primary method for extracting the raw username or profile handle from a full URL or user input.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — social network identifier code (e.g. `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: InputSocialValue`}),` — full profile URL, username string, number, null, or undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — the extracted clean username or value, or an empty string if invalid or dangerous.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

const username = MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// Result: 'dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`getbyitem`,children:c.jsx(n.code,{children:`getByItem`})}),`
`,c.jsx(n.p,{children:`Extracts the clean username directly using an already resolved social network configuration item (avoiding redundant lookup by code).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: InputSocialItem | undefined`}),` — social network configuration item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: InputSocialValue`}),` — full profile URL, username string, number, null, or undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — the extracted clean username or value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, MediaSocials, InputSocialType } from '@dxtmisha/media'

const item = MediaSocials.get(InputSocialType.github)
const username = MediaSocialValue.getByItem(item, 'https://github.com/dxtmisha')
// Result: 'dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`internal-processing-pipeline`,children:`Internal Processing Pipeline`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toAt(value: string): string`}),` — strips leading `,c.jsx(n.code,{children:`@`}),` symbols from the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toClearUrl(url: InputSocialValue): string`}),` — strips protocol, www, ports, query parameters, and hashes, and guards against dangerous protocols.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toPrefix(value: string, prefixClear?: RegExp): string`}),` — removes the platform URL prefix using the network's configured pattern.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toQueryOrHash(value: string): string`}),` — removes URL query parameters (`,c.jsx(n.code,{children:`?`}),`) and hash fragments (`,c.jsx(n.code,{children:`#`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSlash(value: string): string`}),` — removes trailing slashes from the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — removes the platform-specific suffix from the end of the value.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — supported input types representing profile URLs or user handles.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum of supported social network codes: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — string union or enum type of supported social network codes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

// Extract username from standard profile URL
MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// -> 'dxtmisha'

// Strips query parameters and hash fragments
MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha?tab=repositories#readme')
// -> 'dxtmisha'

// Handles URLs with port numbers
MediaSocialValue.get(InputSocialType.github, 'https://github.com:443/dxtmisha')
// -> 'dxtmisha'

// Cleans leading @ symbols
MediaSocialValue.get(InputSocialType.telegram, '@dxtmisha')
// -> 'dxtmisha'

// Preserves casing for platforms that support it
MediaSocialValue.get(InputSocialType.github, 'https://github.com/DxTMiShA')
// -> 'DxTMiShA'

// Guards against dangerous URL protocols
MediaSocialValue.get(InputSocialType.github, 'javascript:alert(1)')
// -> ''

// Returns empty string when only domain is provided
MediaSocialValue.get(InputSocialType.github, 'https://github.com/')
// -> ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};