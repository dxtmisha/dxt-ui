import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaSocialIcon - Custom Social Vector Icons Registry`}),`
`,c.jsx(n.h1,{id:`mediasocialicon-class`,children:`MediaSocialIcon Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`MediaSocialIcon`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it. Use `,c.jsx(n.code,{children:`MediaSocial`}),` instead.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaSocialIcon`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` designed for managing the registration, storage, resolution, and application of custom SVG vector icons for social networks. It serves as the centralized icon registry utilized by `,c.jsx(n.code,{children:`MediaSocials`}),` and `,c.jsx(n.code,{children:`MediaSocial`}),` to override default platform icons across the design system.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype-Isolated Registry`}),` — maintains an in-memory dictionary created with `,c.jsx(n.code,{children:`Object.create(null)`}),` that strictly protects against prototype pollution attacks (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Method Chaining`}),` — methods `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),`, and `,c.jsx(n.code,{children:`reset`}),` return `,c.jsx(n.code,{children:`typeof MediaSocialIcon`}),`, enabling expressive chained invocations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single & Batch Registration`}),` — supports registering individual icons with automatic whitespace trimming (`,c.jsx(n.code,{children:`add`}),`) or importing full dictionaries in bulk (`,c.jsx(n.code,{children:`addList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Item Enrichment`}),` — seamlessly applies registered vector icons to social item configurations via `,c.jsx(n.code,{children:`toItem()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-Cost Bailout`}),` — internal `,c.jsx(n.code,{children:`hasCustomIcons`}),` presence flag guarantees O(1) instant return without overhead when no custom icons are registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe State Management`}),` — supports targeted single-network icon removal (`,c.jsx(n.code,{children:`remove`}),`) and full registry clearance (`,c.jsx(n.code,{children:`reset`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Runtime Dependencies`}),` — purely isomorphic, framework-agnostic, and 100% safe for server-side rendering (SSR).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`registry--management`,children:`Registry & Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get icons(): Readonly<InputSocialIcons>`}),` — returns a prototype-less snapshot dictionary of all registered custom icons for read-only access.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static has(code: InputSocialTypeValue): boolean`}),` — checks whether a custom icon is registered for the specified social network code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): string | undefined`}),` — returns the custom SVG icon string for the specified social network, or `,c.jsx(n.code,{children:`undefined`}),` if not registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static add(code: InputSocialTypeValue, icon: string): typeof MediaSocialIcon`}),` — registers a custom vector icon string (with automatic whitespace trimming) for a specific social network. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addList(icons: InputSocialIcons): typeof MediaSocialIcon`}),` — registers multiple custom vector icons in batch from a dictionary. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static remove(code: InputSocialTypeValue): boolean`}),` — removes a custom icon by social network code, returning `,c.jsx(n.code,{children:`true`}),` if it existed and was removed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): typeof MediaSocialIcon`}),` — resets and clears all registered custom icons from the registry. Returns the class constructor for method chaining.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`item-transformation`,children:`Item Transformation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toItem<Mask = unknown>(item: InputSocialItem<Mask>): InputSocialItem<Mask>`}),` — safely enriches a social network configuration item with its registered custom vector icon, returning a shallow clone.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Partial<Record<InputSocialType, string>>`}),` — dictionary mapping social network codes to SVG markup strings or icon names.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — unique social network identifier code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — display name of the social platform.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — resolved or custom icon markup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — URL prefix for user profile links.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — normalized URL prefix pattern for matching or stripping.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — URL suffix for user profile links.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — optional input mask configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — nickname prefix symbol or string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — pattern to match or clean nickname value.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum of supported social network codes: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

// Register custom icons with fluent method chaining
MediaSocialIcon
  .reset()
  .add(InputSocialType.github, '<svg class="custom-gh">...</svg>')
  .addList({
    [InputSocialType.telegram]: '<svg class="custom-tg">...</svg>',
    [InputSocialType.instagram]: '<svg class="custom-ig">...</svg>'
  })

// Check if a custom icon exists
if (MediaSocialIcon.has(InputSocialType.github)) {
  const iconMarkup = MediaSocialIcon.get(InputSocialType.github)
  console.log(iconMarkup)
}

// Retrieve snapshot of all registered custom icons
const allIcons = MediaSocialIcon.icons
console.log(Object.keys(allIcons))

// Remove a specific icon
MediaSocialIcon.remove(InputSocialType.github)

// Reset all icons
MediaSocialIcon.reset()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};