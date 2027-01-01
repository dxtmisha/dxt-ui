import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsEmailAbstract - Базовый email-провайдер (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsemailabstract`,children:`Класс CmsEmailAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsEmailAbstract`}),` наследует `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` и является `,c.jsx(t.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для адаптеров отправки email (SMTP, Resend, SendGrid, AWS SES и др.). Он задаёт `,c.jsx(t.code,{children:`CMS_EMAIL_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-email'`}),`), проверяет и приводит email-адреса к нижнему регистру через `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail()`}),`, требует непустые `,c.jsx(t.code,{children:`subject`}),` и тело письма (`,c.jsx(t.code,{children:`text`}),` или `,c.jsx(t.code,{children:`html`}),`), защищает заголовки от `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` инъекций и валидирует вложения.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация и дедупликация email`}),` — нормализует `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`replyTo`}),` и `,c.jsx(t.code,{children:`defaultFrom`}),` через `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от инъекции заголовков`}),` — отклоняет символы `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),` и `,c.jsx(t.code,{children:`\\0`}),` в `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`attachment.filename`}),`, `,c.jsx(t.code,{children:`attachment.contentType`}),` и полях отправителя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка обязательного содержимого`}),` — требует непустую тему `,c.jsx(t.code,{children:`subject`}),` и хотя бы одно из полей `,c.jsx(t.code,{children:`text`}),` или `,c.jsx(t.code,{children:`html`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгая проверка вложений`}),` — убеждается, что у каждого вложения безопасное непустое `,c.jsx(t.code,{children:`filename`}),` и корректный тип `,c.jsx(t.code,{children:`content`}),` (`,c.jsx(t.code,{children:`string`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),` или `,c.jsx(t.code,{children:`ArrayBuffer`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая регистрация`}),` — подклассы наследуют `,c.jsx(t.code,{children:`send()`}),` и `,c.jsx(t.code,{children:`toInitOptions()`}),` и могут передаваться напрямую в `,c.jsx(t.code,{children:`CmsEmail.init(provider)`}),` или `,c.jsx(t.code,{children:`initCmsApi({ email: provider })`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Подклассы передают `,c.jsx(t.code,{children:`CmsNotificationProviderOptions`}),` в `,c.jsx(t.code,{children:`super(options)`}),`. `,c.jsx(t.code,{children:`CmsEmailAbstract`}),` валидирует `,c.jsx(t.code,{children:`options.defaultFrom`}),` сразу после `,c.jsx(t.code,{children:`super(options)`}),` и выбрасывает `,c.jsx(t.code,{children:`cms-email:config`}),` при ошибке.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — необязательные параметры email-провайдера (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`валидация-и-нормализация-email-protected`,children:`Валидация и нормализация email (protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeAttachments(attachments: unknown): CmsNotificationAttachment[] | undefined`}),` — проверяет массив вложений: безопасное непустое `,c.jsx(t.code,{children:`filename`}),`, допустимый `,c.jsx(t.code,{children:`content`}),` (`,c.jsx(t.code,{children:`string | ArrayBufferView | ArrayBuffer`}),`) и отсутствие управляющих символов в `,c.jsx(t.code,{children:`contentType`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: CmsEmailMessage): CmsEmailNormalizedMessage`}),` — валидирует и нормализует `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`replyTo`}),`, `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`attachments`}),`, `,c.jsx(t.code,{children:`group`}),` и `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — нормализует необязательный адрес отправителя или `,c.jsx(t.code,{children:`replyTo`}),`; возвращает `,c.jsx(t.code,{children:`undefined`}),` для пустого значения либо при ошибке и `,c.jsx(t.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — проверяет один email через `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail(recipient, false)`}),` или выбрасывает `,c.jsx(t.code,{children:`cms-email:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Необязательные поля `,c.jsx(t.code,{children:`cc`}),`/`,c.jsx(t.code,{children:`bcc`}),` принимают `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`[]`}),` и опускаются из нормализованного объекта, если пусты. `,c.jsx(t.code,{children:`subject`}),` должен быть непустым и не содержать `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`, а хотя бы одно из полей `,c.jsx(t.code,{children:`text`}),`/`,c.jsx(t.code,{children:`html`}),` — непустым.`]}),`
`,c.jsxs(t.h2,{id:`причины-ошибок-cms-email`,children:[`Причины ошибок (`,c.jsx(t.code,{children:`cms-email`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`config`}),` — некорректный или пустой email в `,c.jsx(t.code,{children:`defaultFrom`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidRecipient`}),` — некорректный или отсутствующий email в `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),` или `,c.jsx(t.code,{children:`replyTo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidMessage`}),` — пустая тема `,c.jsx(t.code,{children:`subject`}),`, отсутствие тела (`,c.jsx(t.code,{children:`text`}),` и `,c.jsx(t.code,{children:`html`}),`), управляющие символы или некорректные вложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`send`}),` — ошибка при выполнении `,c.jsx(t.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};