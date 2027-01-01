import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaSocialNickname - Social Profile Nickname and Handle Formatter`}),`
`,c.jsx(t.h1,{id:`mediasocialnickname-class`,children:`MediaSocialNickname Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaSocialNickname`}),` class is a `,c.jsx(t.strong,{children:`Primary Class (Static)`}),` designed for formatting and resolving social network handles and nicknames with platform-specific prefixes (such as `,c.jsx(t.code,{children:`'@'`}),` or `,c.jsx(t.code,{children:`'u/'`}),`) across 35+ supported platforms.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Canonical Nickname Formatting`}),` — formats raw usernames or profile URLs into standard platform handles with appropriate prefixes (e.g. `,c.jsx(t.code,{children:`'@dxtmisha'`}),`, `,c.jsx(t.code,{children:`'u/dxtmisha'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Handle Validation`}),` — validates handles against platform-specific regex patterns (`,c.jsx(t.code,{children:`nicknameClear`}),`) and strips redundant subpaths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prefix Collision Prevention`}),` — safely handles inputs that already include single or multiple `,c.jsx(t.code,{children:`@`}),` symbols without duplicating prefixes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`URL Handle Extraction`}),` — extracts clean handles directly from full profile URLs, stripping query parameters, hashes, and domains via `,c.jsx(t.code,{children:`MediaSocialValue`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Protocol Injection Defense`}),` — strictly blocks dangerous schemes (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),`, `,c.jsx(t.code,{children:`vbscript:`}),`), immediately returning an empty string to prevent XSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Runtime Dependencies`}),` — pure isomorphic string manipulation, 100% SSR-safe, and fully tree-shakeable.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Primary method for formatting a social network nickname by platform code and username/value.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — social network identifier code (e.g. `,c.jsx(t.code,{children:`'github'`}),`, `,c.jsx(t.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: InputSocialValue`}),` — username, URL, partial value, number, null, or undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — formatted nickname with prefix (e.g. `,c.jsx(t.code,{children:`'@username'`}),`), or an empty string if invalid or unsupported.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

const nickname = MediaSocialNickname.get(InputSocialType.telegram, 'dxtmisha')
// Result: '@dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`internal-helpers`,children:`Internal Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toClean(value: string, nicknameClear?: RegExp): string`}),` — cleans and validates the nickname value against the regular expression pattern.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | number | null | undefined`}),` — supported input types representing profile usernames, URLs, or partial handles.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum of supported social network codes: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — string union or enum type of supported social network codes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

// Format nickname with @ prefix
MediaSocialNickname.get(InputSocialType.instagram, 'dxtmisha')
// -> '@dxtmisha'

// Extract handle directly from full profile URL
MediaSocialNickname.get(InputSocialType.telegram, 'https://t.me/dxtmisha')
// -> '@dxtmisha'

// Handle platform-specific prefixes (Reddit uses 'u/')
MediaSocialNickname.get(InputSocialType.reddit, 'dxtmisha')
// -> 'u/dxtmisha'

// Prevent double @ symbols
MediaSocialNickname.get(InputSocialType.telegram, '@dxtmisha')
// -> '@dxtmisha'

// Returns empty string for platforms without nickname support
MediaSocialNickname.get(InputSocialType.whatsapp, '+1234567890')
// -> ''

// Blocks dangerous URL protocols
MediaSocialNickname.get(InputSocialType.instagram, 'javascript:alert(1)')
// -> ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};