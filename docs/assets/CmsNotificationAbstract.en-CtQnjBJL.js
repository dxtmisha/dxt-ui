import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsNotificationAbstract - Base Notification Provider (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsnotificationabstract-class`,children:`CmsNotificationAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` class extends `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` and is the `,c.jsx(n.strong,{children:`Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` implementing `,c.jsx(n.code,{children:`CmsNotificationProvider`}),` for email and SMS delivery adapters (`,c.jsx(n.code,{children:`CmsEmailAbstract`}),`, `,c.jsx(n.code,{children:`CmsSmsAbstract`}),`). It provides a unified `,c.jsx(n.code,{children:`send()`}),` and `,c.jsx(n.code,{children:`toInitOptions()`}),` API, recipient normalization and `,c.jsx(n.code,{children:`O(n)`}),` deduplication, control-character protection (`,c.jsx(n.code,{children:`CR`}),`, `,c.jsx(n.code,{children:`LF`}),`, `,c.jsx(n.code,{children:`NUL`}),`), `,c.jsx(n.code,{children:`defaultFrom`}),` resolution, metadata sanitization, delivery result normalization, and centralized `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` error routing.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Unified `,c.jsx(n.code,{children:`CmsNotificationProvider`}),` Contract`]}),` — implements `,c.jsx(n.code,{children:`send()`}),` and `,c.jsx(n.code,{children:`toInitOptions()`}),`, binding `,c.jsx(n.code,{children:`send`}),` in the constructor so provider instances can be passed directly to `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`CmsSms.init()`}),`, or `,c.jsx(n.code,{children:`initCmsApi()`}),` with a single validation/normalization pass.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Control-Character Protection (`,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`)`]}),` — rejects unsafe `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),`, and `,c.jsx(n.code,{children:`\\0`}),` characters via `,c.jsx(n.code,{children:`hasControlCharacters()`}),` inside `,c.jsx(n.code,{children:`normalizeOptionalSender()`}),` and channel overrides.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`O(n)`}),` Recipient Deduplication`]}),` — normalizes single recipients or arrays via `,c.jsx(n.code,{children:`toArray()`}),` and deduplicates normalized values with a `,c.jsx(n.code,{children:`Set<string>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized Results & Safe Metadata`}),` — converts `,c.jsx(n.code,{children:`void`}),`, `,c.jsx(n.code,{children:`boolean`}),`, and partial `,c.jsx(n.code,{children:`CmsNotificationResult`}),` values into strict `,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),` objects, dropping blank `,c.jsx(n.code,{children:`id`}),`/`,c.jsx(n.code,{children:`provider`}),` strings and stripping prototype-pollution keys from `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Error Separation`}),` — preserves specific validation error codes (`,c.jsx(n.code,{children:`invalidRecipient`}),`, `,c.jsx(n.code,{children:`invalidMessage`}),`, `,c.jsx(n.code,{children:`config`}),`) while routing unexpected transport exceptions through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` with code `,c.jsx(n.code,{children:`'send'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Subclasses call `,c.jsx(n.code,{children:`super(options)`}),` and then invoke `,c.jsx(n.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` after `,c.jsx(n.code,{children:`this.errorGroup`}),` has been initialized.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — Optional provider configuration (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`send`,children:c.jsx(n.code,{children:`send`})}),`
`,c.jsxs(n.p,{children:[`Validates that `,c.jsx(n.code,{children:`message`}),` is a plain object, normalizes it via `,c.jsx(n.code,{children:`normalizeMessage()`}),`, executes `,c.jsx(n.code,{children:`sendRaw()`}),`, and returns a normalized `,c.jsx(n.code,{children:`CmsNotificationResult`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: TMessage`}),` — Outgoing notification payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — Normalized delivery outcome (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await provider.send({
  to: 'user@example.com',
  text: 'Hello!'
})
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Returns bound initialization options compatible with `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`CmsSms.init()`}),`, and `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`{ send: CmsNotificationSendListener<TNormalized>; defaultFrom?: string }`}),` — Bound `,c.jsx(n.code,{children:`send`}),` callback and optional normalized `,c.jsx(n.code,{children:`defaultFrom`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = provider.toInitOptions()
`})}),`
`,c.jsx(n.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasControlCharacters(value: string): boolean`}),` — Checks whether a string contains `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),`, or `,c.jsx(n.code,{children:`\\0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDefaultFrom(value: unknown): void`}),` — Validates and stores `,c.jsx(n.code,{children:`this.defaultFrom`}),` after subclass `,c.jsx(n.code,{children:`errorGroup`}),` initialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — Trims an optional sender and rejects control characters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipients(recipients: CmsNotificationRecipient | null | undefined, required?: boolean): string[]`}),` — Normalizes and deduplicates recipients in `,c.jsx(n.code,{children:`O(n)`}),`; treats `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` as empty when `,c.jsx(n.code,{children:`required`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeResult(result: CmsNotificationResult | boolean | void): CmsNotificationResult`}),` — Converts `,c.jsx(n.code,{children:`void`}),` (`,c.jsx(n.code,{children:`{ sent: true }`}),`), `,c.jsx(n.code,{children:`boolean`}),`, or object results into strict `,c.jsx(n.code,{children:`CmsNotificationResult`}),`, trimming blank `,c.jsx(n.code,{children:`id`}),`/`,c.jsx(n.code,{children:`provider`}),` and sanitizing `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveDefaultFrom(value: unknown): string`}),` — Validates `,c.jsx(n.code,{children:`defaultFrom`}),` without throwing noisy `,c.jsx(n.code,{children:`invalidRecipient`}),` errors, raising `,c.jsx(n.code,{children:`'config'`}),` on failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveFrom(from: unknown): string | undefined`}),` — Prefers explicit `,c.jsx(n.code,{children:`message.from`}),` over `,c.jsx(n.code,{children:`this.defaultFrom`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sanitizeMetadata(metadata: unknown): Record<string, unknown> | undefined`}),` — Sanitizes optional metadata via `,c.jsx(n.code,{children:`CmsVerification.normalizeMetadata()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`abstract-methods-to-implement`,children:`Abstract Methods to Implement`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — Validates and normalizes a single channel recipient or throws `,c.jsx(n.code,{children:`invalidRecipient`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: TMessage): TNormalized`}),` — Validates and normalizes the outgoing channel message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendRaw(message: TNormalized): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — Performs actual delivery against the external transport or SDK.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsnotificationprovideroptions`,children:c.jsx(n.code,{children:`CmsNotificationProviderOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — `,c.jsxs(n.em,{children:[`(Inherited from `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`)`]}),` Optional provider prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — Optional default sender address or identifier.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsnotificationresult`,children:c.jsx(n.code,{children:`CmsNotificationResult`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sent: boolean`}),` — Whether the message was accepted for delivery.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Optional provider message identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — Optional provider name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — Optional sanitized provider metadata.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor-initialization-order`,children:`Constructor Initialization Order`}),`
`,c.jsxs(n.p,{children:[`Because TypeScript/ES2022 initializes subclass fields after `,c.jsx(n.code,{children:`super()`}),` returns, `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` intentionally does `,c.jsx(n.strong,{children:`not`}),` read `,c.jsx(n.code,{children:`this.errorGroup`}),` inside its constructor. Subclasses must call `,c.jsx(n.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` immediately after `,c.jsx(n.code,{children:`super(options)`}),` so configuration failures report under the subclass's `,c.jsx(n.code,{children:`errorGroup`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};