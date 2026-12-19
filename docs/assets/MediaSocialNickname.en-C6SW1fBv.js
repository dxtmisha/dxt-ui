import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Classes/MediaSocialNickname - Social Profile Nickname and Handle Formatter`}),`
`,c.jsx(n.h1,{id:`mediasocialnickname-class`,children:`MediaSocialNickname Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaSocialNickname`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` designed for formatting and resolving social network handles and nicknames with platform-specific prefixes (such as `,c.jsx(n.code,{children:`'@'`}),` or `,c.jsx(n.code,{children:`'u/'`}),`) across 35+ supported platforms.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Canonical Nickname Formatting`}),` — formats raw usernames or profile URLs into standard platform handles with appropriate prefixes (e.g. `,c.jsx(n.code,{children:`'@dxtmisha'`}),`, `,c.jsx(n.code,{children:`'u/dxtmisha'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Handle Validation`}),` — validates handles against platform-specific regex patterns (`,c.jsx(n.code,{children:`nicknameClear`}),`) and strips redundant subpaths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix Collision Prevention`}),` — safely handles inputs that already include single or multiple `,c.jsx(n.code,{children:`@`}),` symbols without duplicating prefixes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`URL Handle Extraction`}),` — extracts clean handles directly from full profile URLs, stripping query parameters, hashes, and domains via `,c.jsx(n.code,{children:`MediaSocialValue`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Protocol Injection Defense`}),` — strictly blocks dangerous schemes (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`), immediately returning an empty string to prevent XSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Runtime Dependencies`}),` — pure isomorphic string manipulation, 100% SSR-safe, and fully tree-shakeable.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Primary method for formatting a social network nickname by platform code and username/value.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — social network identifier code (e.g. `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: InputSocialValue`}),` — username, URL, partial value, number, null, or undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — formatted nickname with prefix (e.g. `,c.jsx(n.code,{children:`'@username'`}),`), or an empty string if invalid or unsupported.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

const nickname = MediaSocialNickname.get(InputSocialType.telegram, 'dxtmisha')
// Result: '@dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`internal-helpers`,children:`Internal Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toClean(value: string, nicknameClear?: RegExp): string`}),` — cleans and validates the nickname value against the regular expression pattern.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — supported input types representing profile usernames, URLs, or partial handles.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum of supported social network codes: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — string union or enum type of supported social network codes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};