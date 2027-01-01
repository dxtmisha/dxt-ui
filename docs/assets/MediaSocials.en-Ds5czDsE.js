import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaSocials - Social Networks Metadata Catalog and Lookup`}),`
`,c.jsx(n.h1,{id:`mediasocials-class`,children:`MediaSocials Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`MediaSocials`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it. Use `,c.jsx(n.code,{children:`MediaSocial`}),` instead.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaSocials`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` responsible for storing, indexing, and serving social network configurations and metadata catalog items. It provides centralized lookup by network code with lazy indexing and integrates with `,c.jsx(n.code,{children:`MediaSocialIcon`}),` to automatically enrich returned items with custom icons.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Social Catalog`}),` — contains complete metadata definitions for over 35 global and regional social networks (e.g., GitHub, Telegram, Instagram, WeChat, Zalo).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Map Indexing`}),` — constructs an in-memory `,c.jsx(n.code,{children:`Map`}),` index on the first lookup for efficient O(1) retrieval by network code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Icon Enrichment`}),` — automatically merges registered custom vector icons from `,c.jsx(n.code,{children:`MediaSocialIcon`}),` into returned item objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Defensive Immutability`}),` — returns shallow copies of configuration items to protect internal catalog integrity against unintended mutations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Interface`}),` — all operations are accessed directly on the class with zero instantiation required.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`catalog--lookup`,children:`Catalog & Lookup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — returns the social network configuration by its code, enriched with custom icons if registered in `,c.jsx(n.code,{children:`MediaSocialIcon`}),`, or `,c.jsx(n.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): InputSocialList`}),` — returns an array of all social network configurations, each enriched with custom icons where applicable.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`internal-helpers`,children:`Internal Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static find(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — performs lazy `,c.jsx(n.code,{children:`Map`}),` initialization and retrieves raw metadata items by code.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — unique social network identifier code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — display name of the social platform.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — URL prefix for user profile links (e.g. `,c.jsx(n.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — normalized URL prefix pattern for matching or stripping profile links.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — URL suffix for user profile links.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — optional input mask configuration for form inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — resolved or custom icon markup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — nickname prefix symbol or string (e.g. `,c.jsx(n.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — pattern to match or clean nickname value.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsociallist`,children:`InputSocialList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`InputSocialItem[]`}),` — array of social network configuration items.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum of supported social network codes: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — string union or enum type of supported social network codes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};