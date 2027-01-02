import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsSms - SMS Delivery Operations (Static)`}),`
`,c.jsx(t.h1,{id:`cmssms-class`,children:`CmsSms Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsSms`}),` class is a `,c.jsx(t.strong,{children:`Static Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for sending SMS messages with pluggable external providers (Twilio, Vonage, AWS SNS, etc.). It mirrors the facade pattern of `,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsStorage`}),`, and `,c.jsx(t.code,{children:`CmsPassword`}),`: when no provider or listener is configured via `,c.jsx(t.code,{children:`CmsSms.init()`}),`, `,c.jsx(t.code,{children:`send()`}),` performs no side effects and safely returns `,c.jsx(t.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe No-Op Defaults`}),` — returns `,c.jsx(t.code,{children:`{ sent: false }`}),` without throwing errors when unconfigured (`,c.jsx(t.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct Provider Support (Single Pass)`}),` — accepts either a `,c.jsx(t.code,{children:`CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>`}),` instance (delegating straight to `,c.jsx(t.code,{children:`provider.send()`}),` without duplicate normalization) or a raw `,c.jsx(t.code,{children:`CmsSmsSendListener`}),` callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`E.164 Validation & Sender ID Protection`}),` — normalizes phone recipients to E.164 digit-only strings and rejects `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` control characters in `,c.jsx(t.code,{children:`from`}),`/`,c.jsx(t.code,{children:`defaultFrom`}),` via `,c.jsx(t.code,{children:`CmsSmsAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isolated Channel State`}),` — maintains its own static `,c.jsx(t.code,{children:`provider`}),` reference, completely independent from `,c.jsx(t.code,{children:`CmsEmail`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(t.h4,{id:`cmssmsisconfigured`,children:c.jsx(t.code,{children:`CmsSms.isConfigured`})}),`
`,c.jsx(t.p,{children:`Checks whether an SMS provider or send listener is currently registered.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if configured, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

if (CmsSms.isConfigured()) {
  console.log('SMS transport is ready')
}
`})}),`
`,c.jsx(t.h4,{id:`cmssmsreset`,children:c.jsx(t.code,{children:`CmsSms.reset`})}),`
`,c.jsx(t.p,{children:`Resets the configured SMS provider/listener and default sender back to the inactive no-op state.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

CmsSms.reset()
`})}),`
`,c.jsx(t.h4,{id:`cmssmsinit`,children:c.jsx(t.code,{children:`CmsSms.init`})}),`
`,c.jsxs(t.p,{children:[`Registers either an SMS provider instance directly (single validation/normalization pass when `,c.jsx(t.code,{children:`defaultFrom`}),` is omitted) or a custom delivery callback with an optional default sender ID or phone number. Passing `,c.jsx(t.code,{children:`undefined`}),` resets the channel to the inactive state.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOrListener?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsSendListener`}),` — Provider instance or custom delivery callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — Optional default sender ID or phone number (wraps the provider if passed alongside a provider instance to apply the override).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`typeof CmsSms`}),` — The `,c.jsx(t.code,{children:`CmsSms`}),` class reference for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms, initCmsApi } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h3,{id:`delivery`,children:`Delivery`}),`
`,c.jsx(t.h4,{id:`cmssmssend`,children:c.jsx(t.code,{children:`CmsSms.send`})}),`
`,c.jsxs(t.p,{children:[`Validates, normalizes, and sends an SMS message through the configured provider or listener. Returns `,c.jsx(t.code,{children:`{ sent: false }`}),` safely when unconfigured.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: CmsSmsMessage`}),` — Outgoing SMS message payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — Normalized delivery outcome (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

const result = await CmsSms.send({
  to: '+84 90 123 4567',
  text: 'Your verification code is 482910',
  group: 'auth:otp'
})
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmssmsmessage`,children:c.jsx(t.code,{children:`CmsSmsMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | readonly string[]`}),` — Target phone number or list of phone numbers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`from?: string`}),` — Optional sender phone number or alphanumeric Sender ID (falls back to `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — Required non-empty plain-text SMS body.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical notification group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — Optional custom metadata.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmssmsnormalizedmessage`,children:c.jsx(t.code,{children:`CmsSmsNormalizedMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Same fields as `,c.jsx(t.code,{children:`CmsSmsMessage`}),`, with `,c.jsx(t.code,{children:`to`}),` normalized and deduplicated to E.164 digit-only `,c.jsx(t.code,{children:`string[]`}),`, `,c.jsx(t.code,{children:`group`}),` trimmed to `,c.jsx(t.code,{children:`string | undefined`}),`, and `,c.jsx(t.code,{children:`metadata`}),` sanitized.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmssmssendlistener`,children:c.jsx(t.code,{children:`CmsSmsSendListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(message: CmsSmsNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — Callback signature for sending normalized SMS messages.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};