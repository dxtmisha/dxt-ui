import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsNotificationAbstract - Base Notification Provider (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsnotificationabstract-class`,children:`CmsNotificationAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` class extends `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` and is the `,c.jsx(t.strong,{children:`Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` implementing `,c.jsx(t.code,{children:`CmsNotificationProvider`}),` for email and SMS delivery adapters (`,c.jsx(t.code,{children:`CmsEmailAbstract`}),`, `,c.jsx(t.code,{children:`CmsSmsAbstract`}),`). It provides a unified `,c.jsx(t.code,{children:`send()`}),` and `,c.jsx(t.code,{children:`toInitOptions()`}),` API, recipient normalization and `,c.jsx(t.code,{children:`O(n)`}),` deduplication, control-character protection (`,c.jsx(t.code,{children:`CR`}),`, `,c.jsx(t.code,{children:`LF`}),`, `,c.jsx(t.code,{children:`NUL`}),`), `,c.jsx(t.code,{children:`defaultFrom`}),` resolution, metadata sanitization, delivery result normalization, and centralized `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` error routing.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Unified `,c.jsx(t.code,{children:`CmsNotificationProvider`}),` Contract`]}),` — implements `,c.jsx(t.code,{children:`send()`}),` and `,c.jsx(t.code,{children:`toInitOptions()`}),`, binding `,c.jsx(t.code,{children:`send`}),` in the constructor so provider instances can be passed directly to `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`CmsSms.init()`}),`, or `,c.jsx(t.code,{children:`initCmsApi()`}),` with a single validation/normalization pass.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Control-Character Protection (`,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`)`]}),` — rejects unsafe `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),`, and `,c.jsx(t.code,{children:`\\0`}),` characters via `,c.jsx(t.code,{children:`hasControlCharacters()`}),` inside `,c.jsx(t.code,{children:`normalizeOptionalSender()`}),` and channel overrides.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`O(n)`}),` Recipient Deduplication`]}),` — normalizes single recipients or arrays via `,c.jsx(t.code,{children:`toArray()`}),` and deduplicates normalized values with a `,c.jsx(t.code,{children:`Set<string>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized Results & Safe Metadata`}),` — converts `,c.jsx(t.code,{children:`void`}),`, `,c.jsx(t.code,{children:`boolean`}),`, and partial `,c.jsx(t.code,{children:`CmsNotificationResult`}),` values into strict `,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),` objects, dropping blank `,c.jsx(t.code,{children:`id`}),`/`,c.jsx(t.code,{children:`provider`}),` strings and stripping prototype-pollution keys from `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Error Separation`}),` — preserves specific validation error codes (`,c.jsx(t.code,{children:`invalidRecipient`}),`, `,c.jsx(t.code,{children:`invalidMessage`}),`, `,c.jsx(t.code,{children:`config`}),`) while routing unexpected transport exceptions through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` with code `,c.jsx(t.code,{children:`'send'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Subclasses call `,c.jsx(t.code,{children:`super(options)`}),` and then invoke `,c.jsx(t.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` after `,c.jsx(t.code,{children:`this.errorGroup`}),` has been initialized.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — Optional provider configuration (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  CmsNotificationAbstract,
  type CmsNotificationMessageBase,
  type CmsNotificationProviderOptions,
  type CmsNotificationResult
} from '@dxtmisha/cms-api'

export class CustomNotificationProvider extends CmsNotificationAbstract<CmsNotificationMessageBase> {
  protected readonly errorGroup = 'cms-custom-notification'

  constructor(options: CmsNotificationProviderOptions = {}) {
    super(options)
    this.initDefaultFrom(options.defaultFrom)
  }

  protected override normalizeRecipient(recipient: unknown): string {
    return String(recipient ?? '').trim()
  }

  protected override normalizeMessage(message: CmsNotificationMessageBase): CmsNotificationMessageBase {
    return {
      ...message,
      to: this.normalizeRecipients(message.to, true)
    }
  }

  protected override async sendRaw(message: CmsNotificationMessageBase): Promise<CmsNotificationResult> {
    return { sent: true, provider: 'custom', metadata: { recipients: message.to } }
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`send`,children:c.jsx(t.code,{children:`send`})}),`
`,c.jsxs(t.p,{children:[`Validates that `,c.jsx(t.code,{children:`message`}),` is a plain object, normalizes it via `,c.jsx(t.code,{children:`normalizeMessage()`}),`, executes `,c.jsx(t.code,{children:`sendRaw()`}),`, and returns a normalized `,c.jsx(t.code,{children:`CmsNotificationResult`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: TMessage`}),` — Outgoing notification payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — Normalized delivery outcome (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await provider.send({
  to: 'user@example.com',
  text: 'Hello!'
})
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Returns bound initialization options compatible with `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`CmsSms.init()`}),`, and `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`{ send: CmsNotificationSendListener<TNormalized>; defaultFrom?: string }`}),` — Bound `,c.jsx(t.code,{children:`send`}),` callback and optional normalized `,c.jsx(t.code,{children:`defaultFrom`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = provider.toInitOptions()
`})}),`
`,c.jsx(t.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasControlCharacters(value: string): boolean`}),` — Checks whether a string contains `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),`, or `,c.jsx(t.code,{children:`\\0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDefaultFrom(value: unknown): void`}),` — Validates and stores `,c.jsx(t.code,{children:`this.defaultFrom`}),` after subclass `,c.jsx(t.code,{children:`errorGroup`}),` initialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — Trims an optional sender and rejects control characters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipients(recipients: CmsNotificationRecipient | null | undefined, required?: boolean): string[]`}),` — Normalizes and deduplicates recipients in `,c.jsx(t.code,{children:`O(n)`}),`; treats `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` as empty when `,c.jsx(t.code,{children:`required`}),` is `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeResult(result: CmsNotificationResult | boolean | void): CmsNotificationResult`}),` — Converts `,c.jsx(t.code,{children:`void`}),` (`,c.jsx(t.code,{children:`{ sent: true }`}),`), `,c.jsx(t.code,{children:`boolean`}),`, or object results into strict `,c.jsx(t.code,{children:`CmsNotificationResult`}),`, trimming blank `,c.jsx(t.code,{children:`id`}),`/`,c.jsx(t.code,{children:`provider`}),` and sanitizing `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveDefaultFrom(value: unknown): string`}),` — Validates `,c.jsx(t.code,{children:`defaultFrom`}),` without throwing noisy `,c.jsx(t.code,{children:`invalidRecipient`}),` errors, raising `,c.jsx(t.code,{children:`'config'`}),` on failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveFrom(from: unknown): string | undefined`}),` — Prefers explicit `,c.jsx(t.code,{children:`message.from`}),` over `,c.jsx(t.code,{children:`this.defaultFrom`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sanitizeMetadata(metadata: unknown): Record<string, unknown> | undefined`}),` — Sanitizes optional metadata via `,c.jsx(t.code,{children:`CmsVerification.normalizeMetadata()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`abstract-methods-to-implement`,children:`Abstract Methods to Implement`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — Validates and normalizes a single channel recipient or throws `,c.jsx(t.code,{children:`invalidRecipient`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: TMessage): TNormalized`}),` — Validates and normalizes the outgoing channel message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendRaw(message: TNormalized): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — Performs actual delivery against the external transport or SDK.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsnotificationprovideroptions`,children:c.jsx(t.code,{children:`CmsNotificationProviderOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — `,c.jsxs(t.em,{children:[`(Inherited from `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`)`]}),` Optional provider prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — Optional default sender address or identifier.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsnotificationresult`,children:c.jsx(t.code,{children:`CmsNotificationResult`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sent: boolean`}),` — Whether the message was accepted for delivery.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Optional provider message identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — Optional provider name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — Optional sanitized provider metadata.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor-initialization-order`,children:`Constructor Initialization Order`}),`
`,c.jsxs(t.p,{children:[`Because TypeScript/ES2022 initializes subclass fields after `,c.jsx(t.code,{children:`super()`}),` returns, `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` intentionally does `,c.jsx(t.strong,{children:`not`}),` read `,c.jsx(t.code,{children:`this.errorGroup`}),` inside its constructor. Subclasses must call `,c.jsx(t.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` immediately after `,c.jsx(t.code,{children:`super(options)`}),` so configuration failures report under the subclass's `,c.jsx(t.code,{children:`errorGroup`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};