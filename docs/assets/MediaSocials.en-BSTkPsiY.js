import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaSocials - Social Networks Metadata Catalog and Lookup`}),`
`,c.jsx(t.h1,{id:`mediasocials-class`,children:`MediaSocials Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`MediaSocials`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it. Use `,c.jsx(t.code,{children:`MediaSocial`}),` instead.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaSocials`}),` class is a `,c.jsx(t.strong,{children:`Primary Class (Static)`}),` responsible for storing, indexing, and serving social network configurations and metadata catalog items. It provides centralized lookup by network code with lazy indexing and integrates with `,c.jsx(t.code,{children:`MediaSocialIcon`}),` to automatically enrich returned items with custom icons.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Social Catalog`}),` — contains complete metadata definitions for over 35 global and regional social networks (e.g., GitHub, Telegram, Instagram, WeChat, Zalo).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Map Indexing`}),` — constructs an in-memory `,c.jsx(t.code,{children:`Map`}),` index on the first lookup for efficient O(1) retrieval by network code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Icon Enrichment`}),` — automatically merges registered custom vector icons from `,c.jsx(t.code,{children:`MediaSocialIcon`}),` into returned item objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Defensive Immutability`}),` — returns shallow copies of configuration items to protect internal catalog integrity against unintended mutations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Interface`}),` — all operations are accessed directly on the class with zero instantiation required.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`catalog--lookup`,children:`Catalog & Lookup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — returns the social network configuration by its code, enriched with custom icons if registered in `,c.jsx(t.code,{children:`MediaSocialIcon`}),`, or `,c.jsx(t.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): InputSocialList`}),` — returns an array of all social network configurations, each enriched with custom icons where applicable.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`internal-helpers`,children:`Internal Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static find(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — performs lazy `,c.jsx(t.code,{children:`Map`}),` initialization and retrieves raw metadata items by code.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — unique social network identifier code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — display name of the social platform.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — URL prefix for user profile links (e.g. `,c.jsx(t.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — normalized URL prefix pattern for matching or stripping profile links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — URL suffix for user profile links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — optional input mask configuration for form inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — resolved or custom icon markup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — nickname prefix symbol or string (e.g. `,c.jsx(t.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — pattern to match or clean nickname value.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsociallist`,children:`InputSocialList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`InputSocialItem[]`}),` — array of social network configuration items.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum of supported social network codes: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — string union or enum type of supported social network codes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

// Retrieve a specific social network configuration
const github = MediaSocials.get(InputSocialType.github)
if (github) {
  console.log(github.name) // 'GitHub'
  console.log(github.prefix) // 'https://github.com/'
  console.log(github.nickname) // '@'
}

// Retrieve the full list of all supported social networks
const socialList = MediaSocials.getList()
console.log(\`Supported networks count: \${socialList.length}\`)

// Safe lookup with unknown or non-existent code
const unknownNetwork = MediaSocials.get('unknown' as any)
console.log(unknownNetwork) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};