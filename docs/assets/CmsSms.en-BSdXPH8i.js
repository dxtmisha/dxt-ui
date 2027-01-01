import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsSms - SMS Delivery Operations (Static)`}),`
`,c.jsx(n.h1,{id:`cmssms-class`,children:`CmsSms Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsSms`}),` class is a `,c.jsx(n.strong,{children:`Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for sending SMS messages with pluggable external providers (Twilio, Vonage, AWS SNS, etc.). It mirrors the facade pattern of `,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsStorage`}),`, and `,c.jsx(n.code,{children:`CmsPassword`}),`: when no provider or listener is configured via `,c.jsx(n.code,{children:`CmsSms.init()`}),`, `,c.jsx(n.code,{children:`send()`}),` performs no side effects and safely returns `,c.jsx(n.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe No-Op Defaults`}),` — returns `,c.jsx(n.code,{children:`{ sent: false }`}),` without throwing errors when unconfigured (`,c.jsx(n.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct Provider Support (Single Pass)`}),` — accepts either a `,c.jsx(n.code,{children:`CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>`}),` instance (delegating straight to `,c.jsx(n.code,{children:`provider.send()`}),` without duplicate normalization) or a raw `,c.jsx(n.code,{children:`CmsSmsSendListener`}),` callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`E.164 Validation & Sender ID Protection`}),` — normalizes phone recipients to E.164 digit-only strings and rejects `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` control characters in `,c.jsx(n.code,{children:`from`}),`/`,c.jsx(n.code,{children:`defaultFrom`}),` via `,c.jsx(n.code,{children:`CmsSmsAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isolated Channel State`}),` — maintains its own static `,c.jsx(n.code,{children:`provider`}),` reference, completely independent from `,c.jsx(n.code,{children:`CmsEmail`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(n.h4,{id:`cmssmsisconfigured`,children:c.jsx(n.code,{children:`CmsSms.isConfigured`})}),`
`,c.jsx(n.p,{children:`Checks whether an SMS provider or send listener is currently registered.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if configured, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

if (CmsSms.isConfigured()) {
  console.log('SMS transport is ready')
}
`})}),`
`,c.jsx(n.h4,{id:`cmssmsreset`,children:c.jsx(n.code,{children:`CmsSms.reset`})}),`
`,c.jsx(n.p,{children:`Resets the configured SMS provider/listener and default sender back to the inactive no-op state.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

CmsSms.reset()
`})}),`
`,c.jsx(n.h4,{id:`cmssmsinit`,children:c.jsx(n.code,{children:`CmsSms.init`})}),`
`,c.jsxs(n.p,{children:[`Registers either an SMS provider instance directly (single validation/normalization pass when `,c.jsx(n.code,{children:`defaultFrom`}),` is omitted) or a custom delivery callback with an optional default sender ID or phone number. Passing `,c.jsx(n.code,{children:`undefined`}),` resets the channel to the inactive state.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOrListener?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsSendListener`}),` — Provider instance or custom delivery callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — Optional default sender ID or phone number (wraps the provider if passed alongside a provider instance to apply the override).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`typeof CmsSms`}),` — The `,c.jsx(n.code,{children:`CmsSms`}),` class reference for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms, initCmsApi } from '@dxtmisha/cms-api'

// 1. Register a callback listener with an alphanumeric sender ID
CmsSms.init(
  async (message) => {
    const id = await smsClient.send(message)
    return { sent: true, id, provider: 'twilio' }
  },
  'DXT-CMS'
)

// 2. Register a CmsSmsAbstract provider directly (single normalization pass)
CmsSms.init(smsProvider)

// 3. Or configure during initCmsApi()
await initCmsApi({ sms: smsProvider })
`})}),`
`,c.jsx(n.h3,{id:`delivery`,children:`Delivery`}),`
`,c.jsx(n.h4,{id:`cmssmssend`,children:c.jsx(n.code,{children:`CmsSms.send`})}),`
`,c.jsxs(n.p,{children:[`Validates, normalizes, and sends an SMS message through the configured provider or listener. Returns `,c.jsx(n.code,{children:`{ sent: false }`}),` safely when unconfigured.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: CmsSmsMessage`}),` — Outgoing SMS message payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — Normalized delivery outcome (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

const result = await CmsSms.send({
  to: '+84 90 123 4567',
  text: 'Your verification code is 482910',
  group: 'auth:otp'
})
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmssmsmessage`,children:c.jsx(n.code,{children:`CmsSmsMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | readonly string[]`}),` — Target phone number or list of phone numbers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`from?: string`}),` — Optional sender phone number or alphanumeric Sender ID (falls back to `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — Required non-empty plain-text SMS body.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical notification group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — Optional custom metadata.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmssmsnormalizedmessage`,children:c.jsx(n.code,{children:`CmsSmsNormalizedMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Same fields as `,c.jsx(n.code,{children:`CmsSmsMessage`}),`, with `,c.jsx(n.code,{children:`to`}),` normalized and deduplicated to E.164 digit-only `,c.jsx(n.code,{children:`string[]`}),`, `,c.jsx(n.code,{children:`group`}),` trimmed to `,c.jsx(n.code,{children:`string | undefined`}),`, and `,c.jsx(n.code,{children:`metadata`}),` sanitized.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmssmssendlistener`,children:c.jsx(n.code,{children:`CmsSmsSendListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(message: CmsSmsNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — Callback signature for sending normalized SMS messages.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};