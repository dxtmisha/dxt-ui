import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsEmailAbstract - Base Email Provider (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsemailabstract-class`,children:`CmsEmailAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsEmailAbstract`}),` class extends `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` and is the `,c.jsx(n.strong,{children:`Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for email delivery adapters (SMTP, Resend, SendGrid, AWS SES, etc.). It configures `,c.jsx(n.code,{children:`CMS_EMAIL_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-email'`}),`), validates and lowercases email addresses via `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail()`}),`, enforces a non-empty `,c.jsx(n.code,{children:`subject`}),` and body (`,c.jsx(n.code,{children:`text`}),` or `,c.jsx(n.code,{children:`html`}),`), protects headers against `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` injection, and validates email attachments.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Email Address Validation & Deduplication`}),` — normalizes `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`replyTo`}),`, and `,c.jsx(n.code,{children:`defaultFrom`}),` to lowercase trimmed emails using `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Header Injection Prevention`}),` — rejects `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),`, and `,c.jsx(n.code,{children:`\\0`}),` characters in `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`attachment.filename`}),`, `,c.jsx(n.code,{children:`attachment.contentType`}),`, and sender fields.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Required Content Validation`}),` — enforces a non-empty trimmed `,c.jsx(n.code,{children:`subject`}),` and at least one of `,c.jsx(n.code,{children:`text`}),` or `,c.jsx(n.code,{children:`html`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Attachment Type Safety`}),` — verifies that each attachment provides a safe non-empty `,c.jsx(n.code,{children:`filename`}),` and valid content (`,c.jsx(n.code,{children:`string`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, or `,c.jsx(n.code,{children:`ArrayBuffer`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct Registration`}),` — subclasses inherit `,c.jsx(n.code,{children:`send()`}),` and `,c.jsx(n.code,{children:`toInitOptions()`}),` and can be passed directly to `,c.jsx(n.code,{children:`CmsEmail.init(provider)`}),` or `,c.jsx(n.code,{children:`initCmsApi({ email: provider })`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Subclasses pass `,c.jsx(n.code,{children:`CmsNotificationProviderOptions`}),` to `,c.jsx(n.code,{children:`super(options)`}),`. `,c.jsx(n.code,{children:`CmsEmailAbstract`}),` validates `,c.jsx(n.code,{children:`options.defaultFrom`}),` immediately after `,c.jsx(n.code,{children:`super(options)`}),` and throws `,c.jsx(n.code,{children:`cms-email:config`}),` if invalid.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — Optional email provider options (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`email-validation--normalization-protected`,children:`Email Validation & Normalization (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeAttachments(attachments: unknown): CmsNotificationAttachment[] | undefined`}),` — Validates that `,c.jsx(n.code,{children:`attachments`}),` is an array of objects with safe non-empty `,c.jsx(n.code,{children:`filename`}),`, valid content (`,c.jsx(n.code,{children:`string | ArrayBufferView | ArrayBuffer`}),`), and control-character-free `,c.jsx(n.code,{children:`contentType`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: CmsEmailMessage): CmsEmailNormalizedMessage`}),` — Validates and normalizes `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`replyTo`}),`, `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`attachments`}),`, `,c.jsx(n.code,{children:`group`}),`, and `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — Normalizes optional email sender/reply-to addresses; returns `,c.jsx(n.code,{children:`undefined`}),` when blank or when invalid and `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — Validates a single email address via `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail(recipient, false)`}),` or throws `,c.jsx(n.code,{children:`cms-email:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Optional `,c.jsx(n.code,{children:`cc`}),`/`,c.jsx(n.code,{children:`bcc`}),` fields accept `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`[]`}),` and are omitted from the normalized payload when empty. `,c.jsx(n.code,{children:`subject`}),` must be non-empty and free of `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`, and at least one of `,c.jsx(n.code,{children:`text`}),` or `,c.jsx(n.code,{children:`html`}),` must be non-empty.`]}),`
`,c.jsxs(n.h2,{id:`error-causes-cms-email`,children:[`Error Causes (`,c.jsx(n.code,{children:`cms-email`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`config`}),` — Invalid or empty `,c.jsx(n.code,{children:`defaultFrom`}),` email address.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidRecipient`}),` — Malformed or missing email address in `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),`, or `,c.jsx(n.code,{children:`replyTo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidMessage`}),` — Missing `,c.jsx(n.code,{children:`subject`}),`, missing body (`,c.jsx(n.code,{children:`text`}),` and `,c.jsx(n.code,{children:`html`}),`), unsafe control characters, or malformed `,c.jsx(n.code,{children:`attachments`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`send`}),` — Failure thrown by `,c.jsx(n.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};