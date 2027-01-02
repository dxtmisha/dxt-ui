import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaSocial - Social Network Profiles and URLs`}),`
`,c.jsx(t.h1,{id:`mediasocial-class`,children:`MediaSocial Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaSocial`}),` class is a `,c.jsx(t.strong,{children:`Primary Class (Static)`}),` designed for managing social network configurations, profile URL generation, handle extraction, and custom icon overrides across 35+ supported platforms.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Built-in Social Catalog`}),` — preconfigured settings for over 35 global and regional social networks (e.g., GitHub, Telegram, LinkedIn, X, WeChat, Zalo).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Profile URL Construction`}),` — automatically builds canonical profile links from raw usernames or handles (`,c.jsx(t.code,{children:`getUrl`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Username Extraction`}),` — parses full profile URLs to safely extract handles by stripping prefixes and suffixes (`,c.jsx(t.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Icon Support`}),` — seamlessly enriches social metadata items with custom vector icons registered via `,c.jsx(t.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Interface`}),` — perform all operations directly on the class without manual instantiation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`url-and-value-management`,children:`URL and Value Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getNickname(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — returns formatted nickname with prefix (e.g. `,c.jsx(t.code,{children:`'@username'`}),`) or an empty string if invalid or unsupported.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getUrl(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — constructs the full profile URL from a username or partial string using the platform's configured prefix and suffix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getValue(code: InputSocialTypeValue, url: InputSocialValue): string`}),` — extracts the raw username or profile handle from a full profile URL by removing prefixes, queries, hashes, and suffixes.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`catalog--retrieval`,children:`Catalog & Retrieval`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — returns the social network configuration by its code, merged with any custom icon registered for that platform in `,c.jsx(t.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): InputSocialList`}),` — returns the complete array of all supported social network configuration items.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`custom-icons`,children:`Custom Icons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addIcon(code: InputSocialTypeValue, icon: string): typeof MediaSocial`}),` — registers a custom icon string or SVG markup for the specified social network via `,c.jsx(t.code,{children:`MediaSocialIcon`}),`. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addIcons(icons: InputSocialIcons): typeof MediaSocial`}),` — registers multiple custom icons in batch from a dictionary via `,c.jsx(t.code,{children:`MediaSocialIcon`}),`. Returns the class constructor for method chaining.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — unique identifier code for the social network.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — human-readable display name of the social platform.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — URL prefix for user profile links (e.g. `,c.jsx(t.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — normalized URL prefix pattern for stripping or matching profile links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — URL suffix for user profile links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — optional input mask configuration for form controls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — resolved or custom icon markup/name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — nickname prefix symbol or string (e.g. `,c.jsx(t.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — pattern to match or clean nickname value.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Partial<Record<InputSocialType, string>>`}),` — dictionary mapping social network codes to icon markup strings or identifiers.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum of supported social network codes: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Build a full profile URL from a username
const profileUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')
// Result: 'https://github.com/dxtmisha'

// Extract raw username from a full profile URL
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')
// Result: 'dxtmisha'

// Format nickname with prefix
const nickname = MediaSocial.getNickname(InputSocialType.instagram, 'dxtmisha')
// Result: '@dxtmisha'

// Retrieve configuration item
const githubConfig = MediaSocial.get(InputSocialType.github)
console.log(githubConfig?.name) // 'GitHub'
console.log(githubConfig?.prefix) // 'https://github.com/'

// Register custom icons directly via MediaSocial (delegates to MediaSocialIcon)
MediaSocial
  .addIcon(InputSocialType.telegram, '<svg class="custom-tg">...</svg>')
  .addIcons({
    [InputSocialType.github]: '<svg class="custom-gh">...</svg>'
  })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};