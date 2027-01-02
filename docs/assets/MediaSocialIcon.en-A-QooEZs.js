import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaSocialIcon - Custom Social Vector Icons Registry`}),`
`,c.jsx(t.h1,{id:`mediasocialicon-class`,children:`MediaSocialIcon Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`MediaSocialIcon`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/media`}),` and is not exported by the package, so it cannot be imported from it. Use `,c.jsx(t.code,{children:`MediaSocial`}),` instead.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaSocialIcon`}),` class is a `,c.jsx(t.strong,{children:`Primary Class (Static)`}),` designed for managing the registration, storage, resolution, and application of custom SVG vector icons for social networks. It serves as the centralized icon registry utilized by `,c.jsx(t.code,{children:`MediaSocials`}),` and `,c.jsx(t.code,{children:`MediaSocial`}),` to override default platform icons across the design system.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype-Isolated Registry`}),` — maintains an in-memory dictionary created with `,c.jsx(t.code,{children:`Object.create(null)`}),` that strictly protects against prototype pollution attacks (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Method Chaining`}),` — methods `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`addList`}),`, and `,c.jsx(t.code,{children:`reset`}),` return `,c.jsx(t.code,{children:`typeof MediaSocialIcon`}),`, enabling expressive chained invocations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single & Batch Registration`}),` — supports registering individual icons with automatic whitespace trimming (`,c.jsx(t.code,{children:`add`}),`) or importing full dictionaries in bulk (`,c.jsx(t.code,{children:`addList`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Item Enrichment`}),` — seamlessly applies registered vector icons to social item configurations via `,c.jsx(t.code,{children:`toItem()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-Cost Bailout`}),` — internal `,c.jsx(t.code,{children:`hasCustomIcons`}),` presence flag guarantees O(1) instant return without overhead when no custom icons are registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe State Management`}),` — supports targeted single-network icon removal (`,c.jsx(t.code,{children:`remove`}),`) and full registry clearance (`,c.jsx(t.code,{children:`reset`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Runtime Dependencies`}),` — purely isomorphic, framework-agnostic, and 100% safe for server-side rendering (SSR).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`registry--management`,children:`Registry & Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get icons(): Readonly<InputSocialIcons>`}),` — returns a prototype-less snapshot dictionary of all registered custom icons for read-only access.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static has(code: InputSocialTypeValue): boolean`}),` — checks whether a custom icon is registered for the specified social network code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): string | undefined`}),` — returns the custom SVG icon string for the specified social network, or `,c.jsx(t.code,{children:`undefined`}),` if not registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static add(code: InputSocialTypeValue, icon: string): typeof MediaSocialIcon`}),` — registers a custom vector icon string (with automatic whitespace trimming) for a specific social network. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addList(icons: InputSocialIcons): typeof MediaSocialIcon`}),` — registers multiple custom vector icons in batch from a dictionary. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static remove(code: InputSocialTypeValue): boolean`}),` — removes a custom icon by social network code, returning `,c.jsx(t.code,{children:`true`}),` if it existed and was removed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): typeof MediaSocialIcon`}),` — resets and clears all registered custom icons from the registry. Returns the class constructor for method chaining.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`item-transformation`,children:`Item Transformation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static toItem<Mask = unknown>(item: InputSocialItem<Mask>): InputSocialItem<Mask>`}),` — safely enriches a social network configuration item with its registered custom vector icon, returning a shallow clone.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Partial<Record<InputSocialType, string>>`}),` — dictionary mapping social network codes to SVG markup strings or icon names.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — unique social network identifier code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — display name of the social platform.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — resolved or custom icon markup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — URL prefix for user profile links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — normalized URL prefix pattern for matching or stripping.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — URL suffix for user profile links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — optional input mask configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — nickname prefix symbol or string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — pattern to match or clean nickname value.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum of supported social network codes: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};