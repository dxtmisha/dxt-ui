import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsEmail - Email Delivery Operations (Static)`}),`
`,c.jsx(n.h1,{id:`cmsemail-class`,children:`CmsEmail Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsEmail`}),` class is a `,c.jsx(n.strong,{children:`Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for sending emails with pluggable external providers (SMTP, Resend, SendGrid, AWS SES, etc.). It mirrors the facade pattern of `,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsStorage`}),`, and `,c.jsx(n.code,{children:`CmsPassword`}),`: when no provider or listener is configured via `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`send()`}),` performs no side effects and safely returns `,c.jsx(n.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe No-Op Defaults`}),` — returns `,c.jsx(n.code,{children:`{ sent: false }`}),` without throwing errors when unconfigured (`,c.jsx(n.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct Provider Support (Single Pass)`}),` — accepts either a `,c.jsx(n.code,{children:`CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>`}),` instance (delegating straight to `,c.jsx(n.code,{children:`provider.send()`}),` without duplicate normalization) or a raw `,c.jsx(n.code,{children:`CmsEmailSendListener`}),` callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full Validation & Header Protection`}),` — validates email addresses, `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`text`}),`/`,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`attachments`}),`, and rejects `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` control characters via `,c.jsx(n.code,{children:`CmsEmailAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isolated Channel State`}),` — maintains its own static `,c.jsx(n.code,{children:`provider`}),` reference, completely independent from `,c.jsx(n.code,{children:`CmsSms`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(n.h4,{id:`cmsemailisconfigured`,children:c.jsx(n.code,{children:`CmsEmail.isConfigured`})}),`
`,c.jsx(n.p,{children:`Checks whether an email provider or send listener is currently registered.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if configured, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

if (CmsEmail.isConfigured()) {
  console.log('Email transport is ready')
}
`})}),`
`,c.jsx(n.h4,{id:`cmsemailreset`,children:c.jsx(n.code,{children:`CmsEmail.reset`})}),`
`,c.jsx(n.p,{children:`Resets the configured email provider/listener and default sender back to the inactive no-op state.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

CmsEmail.reset()
`})}),`
`,c.jsx(n.h4,{id:`cmsemailinit`,children:c.jsx(n.code,{children:`CmsEmail.init`})}),`
`,c.jsxs(n.p,{children:[`Registers either an email provider instance directly (single validation/normalization pass when `,c.jsx(n.code,{children:`defaultFrom`}),` is omitted) or a custom delivery callback with an optional default sender email address. Passing `,c.jsx(n.code,{children:`undefined`}),` resets the channel to the inactive state.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOrListener?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailSendListener`}),` — Provider instance or custom delivery callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — Optional default sender email address (wraps the provider if passed alongside a provider instance to apply the override).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`typeof CmsEmail`}),` — The `,c.jsx(n.code,{children:`CmsEmail`}),` class reference for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail, initCmsApi } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h3,{id:`delivery`,children:`Delivery`}),`
`,c.jsx(n.h4,{id:`cmsemailsend`,children:c.jsx(n.code,{children:`CmsEmail.send`})}),`
`,c.jsxs(n.p,{children:[`Validates, normalizes, and sends an email message through the configured provider or listener. Returns `,c.jsx(n.code,{children:`{ sent: false }`}),` safely when unconfigured.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: CmsEmailMessage`}),` — Outgoing email message payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — Normalized delivery outcome (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

const result = await CmsEmail.send({
  to: ['user@example.com'],
  subject: 'Password reset',
  text: 'Use this link to reset your password.',
  html: '<p>Use this link to reset your password.</p>',
  group: 'auth:reset'
})
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsemailmessage`,children:c.jsx(n.code,{children:`CmsEmailMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | readonly string[]`}),` — Target recipient email address or list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`from?: string`}),` — Optional sender email address (falls back to `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subject: string`}),` — Required non-empty subject without `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Optional plain-text body (at least one of `,c.jsx(n.code,{children:`text`}),` or `,c.jsx(n.code,{children:`html`}),` is required).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html?: string`}),` — Optional HTML body.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cc?: string | readonly string[]`}),` — Optional carbon-copy recipients.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bcc?: string | readonly string[]`}),` — Optional blind carbon-copy recipients.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replyTo?: string`}),` — Optional reply-to email address.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attachments?: CmsNotificationAttachment[]`}),` — Optional email attachments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical notification group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — Optional custom metadata.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsemailnormalizedmessage`,children:c.jsx(n.code,{children:`CmsEmailNormalizedMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Same fields as `,c.jsx(n.code,{children:`CmsEmailMessage`}),`, with `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc?`}),`, `,c.jsx(n.code,{children:`bcc?`}),` normalized and deduplicated to `,c.jsx(n.code,{children:`string[]`}),`, `,c.jsx(n.code,{children:`group`}),` trimmed to `,c.jsx(n.code,{children:`string | undefined`}),`, and `,c.jsx(n.code,{children:`metadata`}),` sanitized.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsemailsendlistener`,children:c.jsx(n.code,{children:`CmsEmailSendListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(message: CmsEmailNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — Callback signature for sending normalized email messages.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};