import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaSocialValue - Social Profile URL Parser and Handle Extractor`}),`
`,c.jsx(t.h1,{id:`mediasocialvalue-class`,children:`MediaSocialValue Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaSocialValue`}),` class is a `,c.jsx(t.strong,{children:`Primary Class (Static)`}),` designed for parsing social network profile URLs and user inputs, removing query parameters, hashes, protocols, prefixes, and suffixes to extract clean platform handles and usernames across 35+ supported platforms.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Handle Extraction`}),` — removes domains, protocol schemes, www prefixes, ports, and trailing slashes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Query & Hash Sanitization`}),` — automatically strips URL query parameters and anchor fragments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Protocol Injection Defense`}),` — immediately blocks dangerous URL schemes (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),`, `,c.jsx(t.code,{children:`vbscript:`}),`) returning an empty string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Platform Normalization`}),` — leverages platform-specific regex patterns (`,c.jsx(t.code,{children:`prefixClear`}),`) and custom profile suffixes (`,c.jsx(t.code,{children:`suffix`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static & Isomorphic`}),` — pure functions with zero runtime dependencies, 100% SSR-safe, and fully tree-shakeable.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Primary method for extracting the raw username or profile handle from a full URL or user input.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — social network identifier code (e.g. `,c.jsx(t.code,{children:`'github'`}),`, `,c.jsx(t.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: InputSocialValue`}),` — full profile URL, username string, number, null, or undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — the extracted clean username or value, or an empty string if invalid or dangerous.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

const username = MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// Result: 'dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`getbyitem`,children:c.jsx(t.code,{children:`getByItem`})}),`
`,c.jsx(t.p,{children:`Extracts the clean username directly using an already resolved social network configuration item (avoiding redundant lookup by code).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: InputSocialItem | undefined`}),` — social network configuration item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: InputSocialValue`}),` — full profile URL, username string, number, null, or undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — the extracted clean username or value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialValue, MediaSocial, InputSocialType } from '@dxtmisha/media'

const item = MediaSocial.get(InputSocialType.github)
const username = MediaSocialValue.getByItem(item, 'https://github.com/dxtmisha')
// Result: 'dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`internal-processing-pipeline`,children:`Internal Processing Pipeline`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toAt(value: string): string`}),` — strips leading `,c.jsx(t.code,{children:`@`}),` symbols from the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toClearUrl(url: InputSocialValue): string`}),` — strips protocol, www, ports, query parameters, and hashes, and guards against dangerous protocols.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toPrefix(value: string, prefixClear?: RegExp): string`}),` — removes the platform URL prefix using the network's configured pattern.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toQueryOrHash(value: string): string`}),` — removes URL query parameters (`,c.jsx(t.code,{children:`?`}),`) and hash fragments (`,c.jsx(t.code,{children:`#`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toSlash(value: string): string`}),` — removes trailing slashes from the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — removes the platform-specific suffix from the end of the value.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | number | null | undefined`}),` — supported input types representing profile URLs or user handles.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum of supported social network codes: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — string union or enum type of supported social network codes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};