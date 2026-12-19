import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Classes/MediaSocial - Social Network Profiles and URLs`}),`
`,c.jsx(n.h1,{id:`mediasocial-class`,children:`MediaSocial Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaSocial`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` designed for managing social network configurations, profile URL generation, handle extraction, and custom icon overrides across 35+ supported platforms.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Built-in Social Catalog`}),` — preconfigured settings for over 35 global and regional social networks (e.g., GitHub, Telegram, LinkedIn, X, WeChat, Zalo).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Profile URL Construction`}),` — automatically builds canonical profile links from raw usernames or handles (`,c.jsx(n.code,{children:`getUrl`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Username Extraction`}),` — parses full profile URLs to safely extract handles by stripping prefixes and suffixes (`,c.jsx(n.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Icon Support`}),` — seamlessly enriches social metadata items with custom vector icons registered via `,c.jsx(n.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Interface`}),` — perform all operations directly on the class without manual instantiation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`url-and-value-management`,children:`URL and Value Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getNickname(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — returns formatted nickname with prefix (e.g. `,c.jsx(n.code,{children:`'@username'`}),`) or an empty string if invalid or unsupported.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getUrl(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — constructs the full profile URL from a username or partial string using the platform's configured prefix and suffix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getValue(code: InputSocialTypeValue, url: InputSocialValue): string`}),` — extracts the raw username or profile handle from a full profile URL by removing prefixes, queries, hashes, and suffixes.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`catalog--retrieval`,children:`Catalog & Retrieval`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — returns the social network configuration by its code, merged with any custom icon registered for that platform in `,c.jsx(n.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): InputSocialList`}),` — returns the complete array of all supported social network configuration items.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`custom-icons`,children:`Custom Icons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addIcon(code: InputSocialTypeValue, icon: string): typeof MediaSocial`}),` — registers a custom icon string or SVG markup for the specified social network via `,c.jsx(n.code,{children:`MediaSocialIcon`}),`. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addIcons(icons: InputSocialIcons): typeof MediaSocial`}),` — registers multiple custom icons in batch from a dictionary via `,c.jsx(n.code,{children:`MediaSocialIcon`}),`. Returns the class constructor for method chaining.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — unique identifier code for the social network.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — human-readable display name of the social platform.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — URL prefix for user profile links (e.g. `,c.jsx(n.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — normalized URL prefix pattern for stripping or matching profile links.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — URL suffix for user profile links.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — optional input mask configuration for form controls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — resolved or custom icon markup/name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — nickname prefix symbol or string (e.g. `,c.jsx(n.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — pattern to match or clean nickname value.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Partial<Record<InputSocialType, string>>`}),` — dictionary mapping social network codes to icon markup strings or identifiers.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum of supported social network codes: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};