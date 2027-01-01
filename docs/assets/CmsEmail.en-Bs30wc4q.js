import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsEmail - Email Delivery Operations (Static)`}),`
`,c.jsx(t.h1,{id:`cmsemail-class`,children:`CmsEmail Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsEmail`}),` class is a `,c.jsx(t.strong,{children:`Static Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for sending emails with pluggable external providers (SMTP, Resend, SendGrid, AWS SES, etc.). It mirrors the facade pattern of `,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsStorage`}),`, and `,c.jsx(t.code,{children:`CmsPassword`}),`: when no provider or listener is configured via `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`send()`}),` performs no side effects and safely returns `,c.jsx(t.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe No-Op Defaults`}),` — returns `,c.jsx(t.code,{children:`{ sent: false }`}),` without throwing errors when unconfigured (`,c.jsx(t.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct Provider Support (Single Pass)`}),` — accepts either a `,c.jsx(t.code,{children:`CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>`}),` instance (delegating straight to `,c.jsx(t.code,{children:`provider.send()`}),` without duplicate normalization) or a raw `,c.jsx(t.code,{children:`CmsEmailSendListener`}),` callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full Validation & Header Protection`}),` — validates email addresses, `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`text`}),`/`,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`attachments`}),`, and rejects `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` control characters via `,c.jsx(t.code,{children:`CmsEmailAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isolated Channel State`}),` — maintains its own static `,c.jsx(t.code,{children:`provider`}),` reference, completely independent from `,c.jsx(t.code,{children:`CmsSms`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(t.h4,{id:`cmsemailisconfigured`,children:c.jsx(t.code,{children:`CmsEmail.isConfigured`})}),`
`,c.jsx(t.p,{children:`Checks whether an email provider or send listener is currently registered.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if configured, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

if (CmsEmail.isConfigured()) {
  console.log('Email transport is ready')
}
`})}),`
`,c.jsx(t.h4,{id:`cmsemailreset`,children:c.jsx(t.code,{children:`CmsEmail.reset`})}),`
`,c.jsx(t.p,{children:`Resets the configured email provider/listener and default sender back to the inactive no-op state.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

CmsEmail.reset()
`})}),`
`,c.jsx(t.h4,{id:`cmsemailinit`,children:c.jsx(t.code,{children:`CmsEmail.init`})}),`
`,c.jsxs(t.p,{children:[`Registers either an email provider instance directly (single validation/normalization pass when `,c.jsx(t.code,{children:`defaultFrom`}),` is omitted) or a custom delivery callback with an optional default sender email address. Passing `,c.jsx(t.code,{children:`undefined`}),` resets the channel to the inactive state.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOrListener?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailSendListener`}),` — Provider instance or custom delivery callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — Optional default sender email address (wraps the provider if passed alongside a provider instance to apply the override).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`typeof CmsEmail`}),` — The `,c.jsx(t.code,{children:`CmsEmail`}),` class reference for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail, initCmsApi } from '@dxtmisha/cms-api'

// 1. Register a callback listener with a default sender
CmsEmail.init(
  async (message) => {
    const id = await mailer.send(message)
    return { sent: true, id, provider: 'smtp' }
  },
  'noreply@example.com'
)

// 2. Register a CmsEmailAbstract provider directly (single normalization pass)
CmsEmail.init(emailProvider)

// 3. Or configure during initCmsApi()
await initCmsApi({ email: emailProvider })
`})}),`
`,c.jsx(t.h3,{id:`delivery`,children:`Delivery`}),`
`,c.jsx(t.h4,{id:`cmsemailsend`,children:c.jsx(t.code,{children:`CmsEmail.send`})}),`
`,c.jsxs(t.p,{children:[`Validates, normalizes, and sends an email message through the configured provider or listener. Returns `,c.jsx(t.code,{children:`{ sent: false }`}),` safely when unconfigured.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: CmsEmailMessage`}),` — Outgoing email message payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — Normalized delivery outcome (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

const result = await CmsEmail.send({
  to: ['user@example.com'],
  subject: 'Password reset',
  text: 'Use this link to reset your password.',
  html: '<p>Use this link to reset your password.</p>',
  group: 'auth:reset'
})
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsemailmessage`,children:c.jsx(t.code,{children:`CmsEmailMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | readonly string[]`}),` — Target recipient email address or list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`from?: string`}),` — Optional sender email address (falls back to `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subject: string`}),` — Required non-empty subject without `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — Optional plain-text body (at least one of `,c.jsx(t.code,{children:`text`}),` or `,c.jsx(t.code,{children:`html`}),` is required).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html?: string`}),` — Optional HTML body.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cc?: string | readonly string[]`}),` — Optional carbon-copy recipients.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bcc?: string | readonly string[]`}),` — Optional blind carbon-copy recipients.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replyTo?: string`}),` — Optional reply-to email address.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attachments?: CmsNotificationAttachment[]`}),` — Optional email attachments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical notification group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — Optional custom metadata.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsemailnormalizedmessage`,children:c.jsx(t.code,{children:`CmsEmailNormalizedMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Same fields as `,c.jsx(t.code,{children:`CmsEmailMessage`}),`, with `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc?`}),`, `,c.jsx(t.code,{children:`bcc?`}),` normalized and deduplicated to `,c.jsx(t.code,{children:`string[]`}),`, `,c.jsx(t.code,{children:`group`}),` trimmed to `,c.jsx(t.code,{children:`string | undefined`}),`, and `,c.jsx(t.code,{children:`metadata`}),` sanitized.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsemailsendlistener`,children:c.jsx(t.code,{children:`CmsEmailSendListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(message: CmsEmailNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — Callback signature for sending normalized email messages.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};