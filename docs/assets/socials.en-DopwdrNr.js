import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/2. Social Networks`}),`
`,c.jsx(n.h1,{id:`social-networks-connection-and-integration`,children:`Social Networks: Connection and Integration`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/media`}),` package includes a complete social network subsystem covering 35+ global and regional platforms (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, Discord, YouTube, etc.). It delivers official brand vector icons, URL prefix/suffix formatting, username parsing, input masks, and dynamic icon overrides.`]}),`
`,c.jsx(n.h2,{id:`connection-approaches`,children:`Connection Approaches`}),`
`,c.jsx(n.p,{children:`Depending on your application needs, you can integrate social network assets in three ways:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Social Icons Dictionary & Registration (`,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`)`]}),` — access brand vector icons via the `,c.jsx(n.code,{children:`socialIcons`}),` dictionary or initialize the static registry via `,c.jsx(n.code,{children:`registerSocialIcons()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`URL Construction & Parsing via `,c.jsx(n.code,{children:`MediaSocial`})]}),` — build canonical profile URLs (`,c.jsx(n.code,{children:`getUrl`}),`) or extract clean handles (`,c.jsx(n.code,{children:`getValue`}),`) for profile forms and input fields.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Icon Registry`}),` — override built-in social icons or add custom corporate links globally across all components.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`the-socialsts-module-dxtmishamediasocials`,children:[`The `,c.jsx(n.code,{children:`socials.ts`}),` Module (`,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`)`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`socials.ts`}),` module serves as the primary asset source for social brand vector icons. It exports:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`socialIcons`}),` dictionary indexed by `,c.jsx(n.code,{children:`InputSocialType`}),` enum codes.`]}),`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`registerSocialIcons()`}),` initialization function.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Note: Individual brand icons are not exported as separate variables; all icons are accessed through the `,c.jsx(n.code,{children:`socialIcons`}),` dictionary or resolved dynamically via `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(n.h3,{id:`1-registersocialicons-helper`,children:[`1. `,c.jsx(n.code,{children:`registerSocialIcons()`}),` Helper`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`registerSocialIcons()`}),` function automatically loads all 35+ default brand SVG icons from `,c.jsx(n.code,{children:`socialIcons`}),` into the `,c.jsx(n.code,{children:`MediaSocial`}),` static registry with a single call:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { registerSocialIcons } from '@dxtmisha/media/socials'

// Registers all default social brand icons in the MediaSocial registry
registerSocialIcons()
`})}),`
`,c.jsxs(n.p,{children:[`Once called, `,c.jsx(n.code,{children:`MediaSocial.get(code)`}),` immediately has access to all registered vector icons, which are automatically used by components like `,c.jsx(n.code,{children:`D1InputSocial`}),`.`]}),`
`,c.jsxs(n.h3,{id:`2-the-socialicons-dictionary`,children:[`2. The `,c.jsx(n.code,{children:`socialIcons`}),` Dictionary`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`socialIcons`}),` object is a typed dictionary (`,c.jsx(n.code,{children:`InputSocialIcons`}),`) mapping each `,c.jsx(n.code,{children:`InputSocialType`}),` enum key to its vector SVG markup:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { socialIcons } from '@dxtmisha/media/socials'
import { InputSocialType } from '@dxtmisha/media'

// Direct dictionary access by enum key
const githubSvg = socialIcons[InputSocialType.github]
const telegramSvg = socialIcons[InputSocialType.telegram]
const linkedinSvg = socialIcons[InputSocialType.linkedin]
`})}),`
`,c.jsx(n.p,{children:`In Vue 3 templates:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="social-links">
    <a href="https://github.com/dxtmisha" target="_blank" v-html="socialIcons['github']" />
    <a href="https://t.me/dxtmisha" target="_blank" v-html="socialIcons['telegram']" />
  </div>
</template>

<script setup lang="ts">
import { socialIcons } from '@dxtmisha/media/socials'
<\/script>
`})}),`
`,c.jsxs(n.h2,{id:`url-management-with-mediasocial`,children:[`URL Management with `,c.jsx(n.code,{children:`MediaSocial`})]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaSocial`}),` class provides helpers to construct canonical profile URLs and extract clean handles without manual regular expressions.`]}),`
`,c.jsxs(n.h3,{id:`constructing-profile-urls-geturl`,children:[`Constructing Profile URLs (`,c.jsx(n.code,{children:`getUrl`}),`)`]}),`
`,c.jsx(n.p,{children:`Constructs a full, valid profile URL from a raw username or handle:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Constructs 'https://github.com/dxtmisha'
const githubUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')

// Constructs 'https://t.me/dxtmisha'
const tgUrl = MediaSocial.getUrl(InputSocialType.telegram, 'dxtmisha')

// If the input already contains the prefix, it is safely returned as-is
const existingUrl = MediaSocial.getUrl(InputSocialType.github, 'https://github.com/dxtmisha')
// Returns: 'https://github.com/dxtmisha'
`})}),`
`,c.jsxs(n.h3,{id:`extracting-handles-getvalue`,children:[`Extracting Handles (`,c.jsx(n.code,{children:`getValue`}),`)`]}),`
`,c.jsx(n.p,{children:`Extracts the raw username from a full profile URL by stripping the platform's configured prefix and suffix:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Extracts 'dxtmisha'
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')

// Extracts 'dxtmisha'
const githubUser = MediaSocial.getValue(InputSocialType.github, 'https://github.com/dxtmisha')
`})}),`
`,c.jsx(n.h2,{id:`registering-custom-social-icons`,children:`Registering Custom Social Icons`}),`
`,c.jsxs(n.p,{children:[`If your design system uses customized brand icons or needs to override default vectors with monochrome or theme-colored variants, use `,c.jsx(n.code,{children:`MediaSocial.addIcon`}),` or `,c.jsx(n.code,{children:`MediaSocial.addIcons`}),`:`]}),`
`,c.jsx(n.h3,{id:`single-icon-override`,children:`Single Icon Override`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Override Telegram icon with a custom SVG
MediaSocial.addIcon(
  InputSocialType.telegram,
  '<svg class="custom-telegram" viewBox="0 0 24 24"><path d="..."/></svg>'
)
`})}),`
`,c.jsx(n.h3,{id:`batch-override`,children:`Batch Override`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

MediaSocial.addIcons({
  [InputSocialType.github]: '<svg class="brand-gh">...</svg>',
  [InputSocialType.x]: '<svg class="brand-x">...</svg>'
})
`})}),`
`,c.jsxs(n.p,{children:[`Once registered, any component calling `,c.jsx(n.code,{children:`MediaSocial.get(code)`}),` or using `,c.jsx(n.code,{children:`D1InputSocial`}),` will immediately render the custom icon.`]}),`
`,c.jsx(n.h2,{id:`querying-social-catalog--metadata`,children:`Querying Social Catalog & Metadata`}),`
`,c.jsx(n.p,{children:`You can retrieve the entire list of supported platforms or look up specific configuration items:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Get configuration for a single platform
const linkedin = MediaSocial.get(InputSocialType.linkedin)
console.log(linkedin?.name)   // 'LinkedIn'
console.log(linkedin?.prefix) // 'https://www.linkedin.com/in/'
console.log(linkedin?.icon)   // Vector SVG string

// Retrieve the full array of all 35+ supported platforms
const allSocials = MediaSocial.getList()
`})}),`
`,c.jsx(n.h2,{id:`integration-with-design-system-components`,children:`Integration with Design System Components`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MediaSocial`}),` integrates seamlessly with form inputs like `,c.jsx(n.code,{children:`D1InputSocial`}),` in `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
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
`,c.jsx(n.h2,{id:`supported-platforms-reference`,children:`Supported Platforms Reference`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`InputSocialType`}),` enum defines 35+ supported social platforms:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`GitHub (`,c.jsx(n.code,{children:`github`}),`)`]}),` — `,c.jsx(n.code,{children:`https://github.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Telegram (`,c.jsx(n.code,{children:`telegram`}),`)`]}),` — `,c.jsx(n.code,{children:`https://t.me/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`LinkedIn (`,c.jsx(n.code,{children:`linkedin`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.linkedin.com/in/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`X / Twitter (`,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`twitter`}),`)`]}),` — `,c.jsx(n.code,{children:`https://x.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Discord (`,c.jsx(n.code,{children:`discord`}),`)`]}),` — `,c.jsx(n.code,{children:`https://discord.gg/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`YouTube (`,c.jsx(n.code,{children:`youtube`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.youtube.com/@`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Instagram (`,c.jsx(n.code,{children:`instagram`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.instagram.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Facebook (`,c.jsx(n.code,{children:`facebook`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.facebook.com/`})]}),`
`,c.jsx(n.li,{children:c.jsxs(n.strong,{children:[`WeChat (`,c.jsx(n.code,{children:`wechat`}),`)`]})}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Zalo (`,c.jsx(n.code,{children:`zalo`}),`)`]}),` — `,c.jsx(n.code,{children:`https://zalo.me/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`VK (`,c.jsx(n.code,{children:`vk`}),`)`]}),` — `,c.jsx(n.code,{children:`https://vk.com/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`TikTok (`,c.jsx(n.code,{children:`tiktok`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.tiktok.com/@`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Reddit (`,c.jsx(n.code,{children:`reddit`}),`)`]}),` — `,c.jsx(n.code,{children:`https://www.reddit.com/user/`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Medium (`,c.jsx(n.code,{children:`medium`}),`)`]}),` — `,c.jsx(n.code,{children:`https://medium.com/@`})]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};