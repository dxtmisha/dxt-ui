import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsEmailAbstract - Base Email Provider (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsemailabstract-class`,children:`CmsEmailAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsEmailAbstract`}),` class extends `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` and is the `,c.jsx(t.strong,{children:`Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for email delivery adapters (SMTP, Resend, SendGrid, AWS SES, etc.). It configures `,c.jsx(t.code,{children:`CMS_EMAIL_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-email'`}),`), validates and lowercases email addresses via `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail()`}),`, enforces a non-empty `,c.jsx(t.code,{children:`subject`}),` and body (`,c.jsx(t.code,{children:`text`}),` or `,c.jsx(t.code,{children:`html`}),`), protects headers against `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` injection, and validates email attachments.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Email Address Validation & Deduplication`}),` — normalizes `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`replyTo`}),`, and `,c.jsx(t.code,{children:`defaultFrom`}),` to lowercase trimmed emails using `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Header Injection Prevention`}),` — rejects `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),`, and `,c.jsx(t.code,{children:`\\0`}),` characters in `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`attachment.filename`}),`, `,c.jsx(t.code,{children:`attachment.contentType`}),`, and sender fields.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Required Content Validation`}),` — enforces a non-empty trimmed `,c.jsx(t.code,{children:`subject`}),` and at least one of `,c.jsx(t.code,{children:`text`}),` or `,c.jsx(t.code,{children:`html`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Attachment Type Safety`}),` — verifies that each attachment provides a safe non-empty `,c.jsx(t.code,{children:`filename`}),` and valid content (`,c.jsx(t.code,{children:`string`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, or `,c.jsx(t.code,{children:`ArrayBuffer`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct Registration`}),` — subclasses inherit `,c.jsx(t.code,{children:`send()`}),` and `,c.jsx(t.code,{children:`toInitOptions()`}),` and can be passed directly to `,c.jsx(t.code,{children:`CmsEmail.init(provider)`}),` or `,c.jsx(t.code,{children:`initCmsApi({ email: provider })`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Subclasses pass `,c.jsx(t.code,{children:`CmsNotificationProviderOptions`}),` to `,c.jsx(t.code,{children:`super(options)`}),`. `,c.jsx(t.code,{children:`CmsEmailAbstract`}),` validates `,c.jsx(t.code,{children:`options.defaultFrom`}),` immediately after `,c.jsx(t.code,{children:`super(options)`}),` and throws `,c.jsx(t.code,{children:`cms-email:config`}),` if invalid.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — Optional email provider options (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  CmsEmailAbstract,
  type CmsEmailNormalizedMessage,
  type CmsNotificationResult
} from '@dxtmisha/cms-api'

export class ResendEmailProvider extends CmsEmailAbstract {
  constructor(
    private readonly sendViaApi: (message: CmsEmailNormalizedMessage) => Promise<string>,
    defaultFrom?: string
  ) {
    super({ defaultFrom })
  }

  protected override async sendRaw(
    message: CmsEmailNormalizedMessage
  ): Promise<CmsNotificationResult> {
    const id = await this.sendViaApi(message)
    return { sent: true, id, provider: 'resend' }
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`email-validation--normalization-protected`,children:`Email Validation & Normalization (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeAttachments(attachments: unknown): CmsNotificationAttachment[] | undefined`}),` — Validates that `,c.jsx(t.code,{children:`attachments`}),` is an array of objects with safe non-empty `,c.jsx(t.code,{children:`filename`}),`, valid content (`,c.jsx(t.code,{children:`string | ArrayBufferView | ArrayBuffer`}),`), and control-character-free `,c.jsx(t.code,{children:`contentType`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: CmsEmailMessage): CmsEmailNormalizedMessage`}),` — Validates and normalizes `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`replyTo`}),`, `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`attachments`}),`, `,c.jsx(t.code,{children:`group`}),`, and `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — Normalizes optional email sender/reply-to addresses; returns `,c.jsx(t.code,{children:`undefined`}),` when blank or when invalid and `,c.jsx(t.code,{children:`isError`}),` is `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — Validates a single email address via `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail(recipient, false)`}),` or throws `,c.jsx(t.code,{children:`cms-email:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Optional `,c.jsx(t.code,{children:`cc`}),`/`,c.jsx(t.code,{children:`bcc`}),` fields accept `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, or `,c.jsx(t.code,{children:`[]`}),` and are omitted from the normalized payload when empty. `,c.jsx(t.code,{children:`subject`}),` must be non-empty and free of `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`, and at least one of `,c.jsx(t.code,{children:`text`}),` or `,c.jsx(t.code,{children:`html`}),` must be non-empty.`]}),`
`,c.jsxs(t.h2,{id:`error-causes-cms-email`,children:[`Error Causes (`,c.jsx(t.code,{children:`cms-email`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`config`}),` — Invalid or empty `,c.jsx(t.code,{children:`defaultFrom`}),` email address.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidRecipient`}),` — Malformed or missing email address in `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),`, or `,c.jsx(t.code,{children:`replyTo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidMessage`}),` — Missing `,c.jsx(t.code,{children:`subject`}),`, missing body (`,c.jsx(t.code,{children:`text`}),` and `,c.jsx(t.code,{children:`html`}),`), unsafe control characters, or malformed `,c.jsx(t.code,{children:`attachments`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`send`}),` — Failure thrown by `,c.jsx(t.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};