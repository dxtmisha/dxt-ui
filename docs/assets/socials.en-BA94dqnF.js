import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/2. Social Networks`}),`
`,c.jsx(t.h1,{id:`social-networks-connection-and-integration`,children:`Social Networks: Connection and Integration`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/media`}),` package includes a complete social network subsystem covering 35+ global and regional platforms (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, Discord, YouTube, etc.). It delivers official brand vector icons, URL prefix/suffix formatting, username parsing, input masks, and dynamic icon overrides.`]}),`
`,c.jsx(t.h2,{id:`connection-approaches`,children:`Connection Approaches`}),`
`,c.jsx(t.p,{children:`Depending on your application needs, you can integrate social network assets in three ways:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Social Icons Dictionary & Registration (`,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`)`]}),` — access brand vector icons via the `,c.jsx(t.code,{children:`socialIcons`}),` dictionary or initialize the static registry via `,c.jsx(t.code,{children:`registerSocialIcons()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`URL Construction & Parsing via `,c.jsx(t.code,{children:`MediaSocial`})]}),` — build canonical profile URLs (`,c.jsx(t.code,{children:`getUrl`}),`) or extract clean handles (`,c.jsx(t.code,{children:`getValue`}),`) for profile forms and input fields.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Icon Registry`}),` — override built-in social icons or add custom corporate links globally across all components.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`the-socialsts-module-dxtmishamediasocials`,children:[`The `,c.jsx(t.code,{children:`socials.ts`}),` Module (`,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`)`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`socials.ts`}),` module serves as the primary asset source for social brand vector icons. It exports:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`socialIcons`}),` dictionary indexed by `,c.jsx(t.code,{children:`InputSocialType`}),` enum codes.`]}),`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`registerSocialIcons()`}),` initialization function.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Note: Individual brand icons are not exported as separate variables; all icons are accessed through the `,c.jsx(t.code,{children:`socialIcons`}),` dictionary or resolved dynamically via `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(t.h3,{id:`1-registersocialicons-helper`,children:[`1. `,c.jsx(t.code,{children:`registerSocialIcons()`}),` Helper`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`registerSocialIcons()`}),` function automatically loads all 35+ default brand SVG icons from `,c.jsx(t.code,{children:`socialIcons`}),` into the `,c.jsx(t.code,{children:`MediaSocial`}),` static registry with a single call:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { registerSocialIcons } from '@dxtmisha/media/socials'

// Registers all default social brand icons in the MediaSocial registry
registerSocialIcons()
`})}),`
`,c.jsxs(t.p,{children:[`Once called, `,c.jsx(t.code,{children:`MediaSocial.get(code)`}),` immediately has access to all registered vector icons, which are automatically used by components like `,c.jsx(t.code,{children:`D1InputSocial`}),`.`]}),`
`,c.jsxs(t.h3,{id:`2-the-socialicons-dictionary`,children:[`2. The `,c.jsx(t.code,{children:`socialIcons`}),` Dictionary`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`socialIcons`}),` object is a typed dictionary (`,c.jsx(t.code,{children:`InputSocialIcons`}),`) mapping each `,c.jsx(t.code,{children:`InputSocialType`}),` enum key to its vector SVG markup:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { socialIcons } from '@dxtmisha/media/socials'
import { InputSocialType } from '@dxtmisha/media'

// Direct dictionary access by enum key
const githubSvg = socialIcons[InputSocialType.github]
const telegramSvg = socialIcons[InputSocialType.telegram]
const linkedinSvg = socialIcons[InputSocialType.linkedin]
`})}),`
`,c.jsx(t.p,{children:`In Vue 3 templates:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <div class="social-links">
    <a href="https://github.com/dxtmisha" target="_blank" v-html="socialIcons['github']" />
    <a href="https://t.me/dxtmisha" target="_blank" v-html="socialIcons['telegram']" />
  </div>
</template>

<script setup lang="ts">
import { socialIcons } from '@dxtmisha/media/socials'
<\/script>
`})}),`
`,c.jsxs(t.h2,{id:`url-management-with-mediasocial`,children:[`URL Management with `,c.jsx(t.code,{children:`MediaSocial`})]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaSocial`}),` class provides helpers to construct canonical profile URLs and extract clean handles without manual regular expressions.`]}),`
`,c.jsxs(t.h3,{id:`constructing-profile-urls-geturl`,children:[`Constructing Profile URLs (`,c.jsx(t.code,{children:`getUrl`}),`)`]}),`
`,c.jsx(t.p,{children:`Constructs a full, valid profile URL from a raw username or handle:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Constructs 'https://github.com/dxtmisha'
const githubUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')

// Constructs 'https://t.me/dxtmisha'
const tgUrl = MediaSocial.getUrl(InputSocialType.telegram, 'dxtmisha')

// If the input already contains the prefix, it is safely returned as-is
const existingUrl = MediaSocial.getUrl(InputSocialType.github, 'https://github.com/dxtmisha')
// Returns: 'https://github.com/dxtmisha'
`})}),`
`,c.jsxs(t.h3,{id:`extracting-handles-getvalue`,children:[`Extracting Handles (`,c.jsx(t.code,{children:`getValue`}),`)`]}),`
`,c.jsx(t.p,{children:`Extracts the raw username from a full profile URL by stripping the platform's configured prefix and suffix:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Extracts 'dxtmisha'
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')

// Extracts 'dxtmisha'
const githubUser = MediaSocial.getValue(InputSocialType.github, 'https://github.com/dxtmisha')
`})}),`
`,c.jsx(t.h2,{id:`registering-custom-social-icons`,children:`Registering Custom Social Icons`}),`
`,c.jsxs(t.p,{children:[`If your design system uses customized brand icons or needs to override default vectors with monochrome or theme-colored variants, use `,c.jsx(t.code,{children:`MediaSocial.addIcon`}),` or `,c.jsx(t.code,{children:`MediaSocial.addIcons`}),`:`]}),`
`,c.jsx(t.h3,{id:`single-icon-override`,children:`Single Icon Override`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Override Telegram icon with a custom SVG
MediaSocial.addIcon(
  InputSocialType.telegram,
  '<svg class="custom-telegram" viewBox="0 0 24 24"><path d="..."/></svg>'
)
`})}),`
`,c.jsx(t.h3,{id:`batch-override`,children:`Batch Override`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

MediaSocial.addIcons({
  [InputSocialType.github]: '<svg class="brand-gh">...</svg>',
  [InputSocialType.x]: '<svg class="brand-x">...</svg>'
})
`})}),`
`,c.jsxs(t.p,{children:[`Once registered, any component calling `,c.jsx(t.code,{children:`MediaSocial.get(code)`}),` or using `,c.jsx(t.code,{children:`D1InputSocial`}),` will immediately render the custom icon.`]}),`
`,c.jsx(t.h2,{id:`querying-social-catalog--metadata`,children:`Querying Social Catalog & Metadata`}),`
`,c.jsx(t.p,{children:`You can retrieve the entire list of supported platforms or look up specific configuration items:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Get configuration for a single platform
const linkedin = MediaSocial.get(InputSocialType.linkedin)
console.log(linkedin?.name)   // 'LinkedIn'
console.log(linkedin?.prefix) // 'https://www.linkedin.com/in/'
console.log(linkedin?.icon)   // Vector SVG string

// Retrieve the full array of all 35+ supported platforms
const allSocials = MediaSocial.getList()
`})}),`
`,c.jsx(t.h2,{id:`integration-with-design-system-components`,children:`Integration with Design System Components`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MediaSocial`}),` integrates seamlessly with form inputs like `,c.jsx(t.code,{children:`D1InputSocial`}),` in `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <d1-input-social
    v-model="socialHandle"
    :type="InputSocialType.telegram"
    label="Telegram Username"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { InputSocialType } from '@dxtmisha/media'

const socialHandle = ref('dxtmisha')
<\/script>
`})}),`
`,c.jsx(t.h2,{id:`supported-platforms-reference`,children:`Supported Platforms Reference`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`InputSocialType`}),` enum defines 35+ supported social platforms:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`GitHub (`,c.jsx(t.code,{children:`github`}),`)`]}),` — `,c.jsx(t.code,{children:`https://github.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Telegram (`,c.jsx(t.code,{children:`telegram`}),`)`]}),` — `,c.jsx(t.code,{children:`https://t.me/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`LinkedIn (`,c.jsx(t.code,{children:`linkedin`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.linkedin.com/in/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`X / Twitter (`,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`twitter`}),`)`]}),` — `,c.jsx(t.code,{children:`https://x.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Discord (`,c.jsx(t.code,{children:`discord`}),`)`]}),` — `,c.jsx(t.code,{children:`https://discord.gg/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`YouTube (`,c.jsx(t.code,{children:`youtube`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.youtube.com/@`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Instagram (`,c.jsx(t.code,{children:`instagram`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.instagram.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Facebook (`,c.jsx(t.code,{children:`facebook`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.facebook.com/`})]}),`
`,c.jsx(t.li,{children:c.jsxs(t.strong,{children:[`WeChat (`,c.jsx(t.code,{children:`wechat`}),`)`]})}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Zalo (`,c.jsx(t.code,{children:`zalo`}),`)`]}),` — `,c.jsx(t.code,{children:`https://zalo.me/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`VK (`,c.jsx(t.code,{children:`vk`}),`)`]}),` — `,c.jsx(t.code,{children:`https://vk.com/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`TikTok (`,c.jsx(t.code,{children:`tiktok`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.tiktok.com/@`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Reddit (`,c.jsx(t.code,{children:`reddit`}),`)`]}),` — `,c.jsx(t.code,{children:`https://www.reddit.com/user/`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Medium (`,c.jsx(t.code,{children:`medium`}),`)`]}),` — `,c.jsx(t.code,{children:`https://medium.com/@`})]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};