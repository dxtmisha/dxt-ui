import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsSmsAbstract - Base SMS Provider (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmssmsabstract-class`,children:`CmsSmsAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsSmsAbstract`}),` class extends `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` and is the `,c.jsx(n.strong,{children:`Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for SMS delivery adapters (Twilio, Vonage, AWS SNS, etc.). It configures `,c.jsx(n.code,{children:`CMS_SMS_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-sms'`}),`), validates and normalizes recipient phone numbers into E.164 digit-only strings via `,c.jsx(n.code,{children:`CmsVerification.normalizePhone()`}),`, requires a non-empty `,c.jsx(n.code,{children:`text`}),` body, and supports alphanumeric Sender IDs with control-character protection.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`E.164 Phone Normalization`}),` — cleans formatting characters and validates recipient numbers using `,c.jsx(n.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` (digits only, no leading `,c.jsx(n.code,{children:`+`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Alphanumeric Sender ID Support`}),` — allows both phone numbers and alphanumeric sender identifiers (such as `,c.jsx(n.code,{children:`'DXT-CMS'`}),`) for `,c.jsx(n.code,{children:`from`}),` and `,c.jsx(n.code,{children:`defaultFrom`}),`, while rejecting `,c.jsx(n.code,{children:`CR`}),`, `,c.jsx(n.code,{children:`LF`}),`, and `,c.jsx(n.code,{children:`NUL`}),` characters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Required Body Validation`}),` — trims `,c.jsx(n.code,{children:`text`}),` and throws `,c.jsx(n.code,{children:`cms-sms:invalidMessage`}),` if empty or missing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct Registration`}),` — subclasses inherit `,c.jsx(n.code,{children:`send()`}),` and `,c.jsx(n.code,{children:`toInitOptions()`}),` and can be passed directly to `,c.jsx(n.code,{children:`CmsSms.init(provider)`}),` or `,c.jsx(n.code,{children:`initCmsApi({ sms: provider })`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Subclasses pass `,c.jsx(n.code,{children:`CmsNotificationProviderOptions`}),` to `,c.jsx(n.code,{children:`super(options)`}),`. `,c.jsx(n.code,{children:`CmsSmsAbstract`}),` validates `,c.jsx(n.code,{children:`options.defaultFrom`}),` immediately after `,c.jsx(n.code,{children:`super(options)`}),` and throws `,c.jsx(n.code,{children:`cms-sms:config`}),` if blank or containing control characters.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — Optional SMS provider options (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  CmsSmsAbstract,
  type CmsNotificationResult,
  type CmsSmsNormalizedMessage
} from '@dxtmisha/cms-api'

export class TwilioSmsProvider extends CmsSmsAbstract {
  constructor(
    private readonly sendViaApi: (message: CmsSmsNormalizedMessage) => Promise<string>,
    defaultFrom?: string
  ) {
    super({ defaultFrom })
  }

  protected override async sendRaw(
    message: CmsSmsNormalizedMessage
  ): Promise<CmsNotificationResult> {
    const id = await this.sendViaApi(message)
    return { sent: true, id, provider: 'twilio' }
  }
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`sms-validation--normalization-protected`,children:`SMS Validation & Normalization (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: CmsSmsMessage): CmsSmsNormalizedMessage`}),` — Validates and normalizes `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`group`}),`, and `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — Validates a single recipient phone number via `,c.jsx(n.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` or throws `,c.jsx(n.code,{children:`cms-sms:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Duplicate phone numbers that normalize to the same digits-only value (for example, `,c.jsx(n.code,{children:`'+84 90 123 4567'`}),` and `,c.jsx(n.code,{children:`'84901234567'`}),`) are deduplicated automatically in `,c.jsx(n.code,{children:`O(n)`}),`.`]}),`
`,c.jsxs(n.h2,{id:`error-causes-cms-sms`,children:[`Error Causes (`,c.jsx(n.code,{children:`cms-sms`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`config`}),` — Blank `,c.jsx(n.code,{children:`defaultFrom`}),` or unsafe control characters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidRecipient`}),` — Invalid/empty recipient phone number or sender containing `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidMessage`}),` — Missing or whitespace-only `,c.jsx(n.code,{children:`text`}),` body.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`send`}),` — Failure thrown by `,c.jsx(n.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};