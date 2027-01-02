import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsSmsAbstract - Base SMS Provider (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmssmsabstract-class`,children:`CmsSmsAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsSmsAbstract`}),` class extends `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` and is the `,c.jsx(t.strong,{children:`Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for SMS delivery adapters (Twilio, Vonage, AWS SNS, etc.). It configures `,c.jsx(t.code,{children:`CMS_SMS_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-sms'`}),`), validates and normalizes recipient phone numbers into E.164 digit-only strings via `,c.jsx(t.code,{children:`CmsVerification.normalizePhone()`}),`, requires a non-empty `,c.jsx(t.code,{children:`text`}),` body, and supports alphanumeric Sender IDs with control-character protection.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`E.164 Phone Normalization`}),` — cleans formatting characters and validates recipient numbers using `,c.jsx(t.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` (digits only, no leading `,c.jsx(t.code,{children:`+`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Alphanumeric Sender ID Support`}),` — allows both phone numbers and alphanumeric sender identifiers (such as `,c.jsx(t.code,{children:`'DXT-CMS'`}),`) for `,c.jsx(t.code,{children:`from`}),` and `,c.jsx(t.code,{children:`defaultFrom`}),`, while rejecting `,c.jsx(t.code,{children:`CR`}),`, `,c.jsx(t.code,{children:`LF`}),`, and `,c.jsx(t.code,{children:`NUL`}),` characters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Required Body Validation`}),` — trims `,c.jsx(t.code,{children:`text`}),` and throws `,c.jsx(t.code,{children:`cms-sms:invalidMessage`}),` if empty or missing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct Registration`}),` — subclasses inherit `,c.jsx(t.code,{children:`send()`}),` and `,c.jsx(t.code,{children:`toInitOptions()`}),` and can be passed directly to `,c.jsx(t.code,{children:`CmsSms.init(provider)`}),` or `,c.jsx(t.code,{children:`initCmsApi({ sms: provider })`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Subclasses pass `,c.jsx(t.code,{children:`CmsNotificationProviderOptions`}),` to `,c.jsx(t.code,{children:`super(options)`}),`. `,c.jsx(t.code,{children:`CmsSmsAbstract`}),` validates `,c.jsx(t.code,{children:`options.defaultFrom`}),` immediately after `,c.jsx(t.code,{children:`super(options)`}),` and throws `,c.jsx(t.code,{children:`cms-sms:config`}),` if blank or containing control characters.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — Optional SMS provider options (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`sms-validation--normalization-protected`,children:`SMS Validation & Normalization (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: CmsSmsMessage): CmsSmsNormalizedMessage`}),` — Validates and normalizes `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`group`}),`, and `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — Validates a single recipient phone number via `,c.jsx(t.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` or throws `,c.jsx(t.code,{children:`cms-sms:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Duplicate phone numbers that normalize to the same digits-only value (for example, `,c.jsx(t.code,{children:`'+84 90 123 4567'`}),` and `,c.jsx(t.code,{children:`'84901234567'`}),`) are deduplicated automatically in `,c.jsx(t.code,{children:`O(n)`}),`.`]}),`
`,c.jsxs(t.h2,{id:`error-causes-cms-sms`,children:[`Error Causes (`,c.jsx(t.code,{children:`cms-sms`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`config`}),` — Blank `,c.jsx(t.code,{children:`defaultFrom`}),` or unsafe control characters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidRecipient`}),` — Invalid/empty recipient phone number or sender containing `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidMessage`}),` — Missing or whitespace-only `,c.jsx(t.code,{children:`text`}),` body.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`send`}),` — Failure thrown by `,c.jsx(t.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};