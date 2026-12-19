import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Classes/MediaSocialUrl - Social Profile URL Builder and Formatter`}),`
`,c.jsx(n.h1,{id:`mediasocialurl-class`,children:`MediaSocialUrl Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaSocialUrl`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` designed for constructing and formatting canonical social network profile URLs from usernames, partial handles, or raw input strings across 35+ supported platforms.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Canonical URL Construction`}),` — automatically builds valid, fully qualified profile URLs from raw usernames or handles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix Collision Prevention`}),` — safely detects if the input already contains a domain, protocol (`,c.jsx(n.code,{children:`http`}),`, `,c.jsx(n.code,{children:`https`}),`), or `,c.jsx(n.code,{children:`www`}),`, replacing or normalizing without duplicating prefixes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Protocol Injection Defense`}),` — strictly blocks dangerous schemes (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`), immediately returning an empty string to prevent XSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Input Cleaning`}),` — strips leading `,c.jsx(n.code,{children:`@`}),` symbols and trims surrounding whitespace.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Suffix Integration`}),` — appends platform-specific path suffixes where configured.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Runtime Dependencies`}),` — pure isomorphic string manipulation, 100% SSR-safe, and fully tree-shakeable.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Primary method for constructing a complete profile URL from a social network code and username/value.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — social network identifier code (e.g. `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: InputSocialValue`}),` — username, partial string, number, null, or undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — full profile URL string, or an empty string if value is empty or contains dangerous schemes.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

const profileUrl = MediaSocialUrl.get(InputSocialType.github, 'dxtmisha')
// Result: 'https://github.com/dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`internal-helpers`,children:`Internal Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toPrefix(value: string, item?: InputSocialItem): string | undefined`}),` — formats the URL string using the item's prefix and prefixClear regex configuration when present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — appends the platform suffix to the URL string if it does not already end with it.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — supported input types representing profile usernames or partial URL strings.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum of supported social network codes: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — string union or enum type of supported social network codes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

// Build profile URL from raw username
MediaSocialUrl.get(InputSocialType.github, 'dxtmisha')
// -> 'https://github.com/dxtmisha'

// Strip leading @ symbol automatically
MediaSocialUrl.get(InputSocialType.telegram, '@dxtmisha')
// -> 'https://t.me/dxtmisha'

// Avoid duplicating prefix when full URL is supplied
MediaSocialUrl.get(InputSocialType.github, 'https://github.com/dxtmisha')
// -> 'https://github.com/dxtmisha'

MediaSocialUrl.get(InputSocialType.github, 'github.com/dxtmisha')
// -> 'https://github.com/dxtmisha'

// Preserves username casing
MediaSocialUrl.get(InputSocialType.github, 'DxTMiShA')
// -> 'https://github.com/DxTMiShA'

// Blocks dangerous URL protocols
MediaSocialUrl.get(InputSocialType.github, 'javascript:alert(1)')
// -> ''

// Returns empty string for empty inputs
MediaSocialUrl.get(InputSocialType.github, '')
// -> ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};