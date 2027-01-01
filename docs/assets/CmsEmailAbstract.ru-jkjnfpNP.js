import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsEmailAbstract - Базовый email-провайдер (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsemailabstract`,children:`Класс CmsEmailAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsEmailAbstract`}),` наследует `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` и является `,c.jsx(n.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для адаптеров отправки email (SMTP, Resend, SendGrid, AWS SES и др.). Он задаёт `,c.jsx(n.code,{children:`CMS_EMAIL_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-email'`}),`), проверяет и приводит email-адреса к нижнему регистру через `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail()`}),`, требует непустые `,c.jsx(n.code,{children:`subject`}),` и тело письма (`,c.jsx(n.code,{children:`text`}),` или `,c.jsx(n.code,{children:`html`}),`), защищает заголовки от `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` инъекций и валидирует вложения.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация и дедупликация email`}),` — нормализует `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`replyTo`}),` и `,c.jsx(n.code,{children:`defaultFrom`}),` через `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от инъекции заголовков`}),` — отклоняет символы `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),` и `,c.jsx(n.code,{children:`\\0`}),` в `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`attachment.filename`}),`, `,c.jsx(n.code,{children:`attachment.contentType`}),` и полях отправителя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка обязательного содержимого`}),` — требует непустую тему `,c.jsx(n.code,{children:`subject`}),` и хотя бы одно из полей `,c.jsx(n.code,{children:`text`}),` или `,c.jsx(n.code,{children:`html`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгая проверка вложений`}),` — убеждается, что у каждого вложения безопасное непустое `,c.jsx(n.code,{children:`filename`}),` и корректный тип `,c.jsx(n.code,{children:`content`}),` (`,c.jsx(n.code,{children:`string`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),` или `,c.jsx(n.code,{children:`ArrayBuffer`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая регистрация`}),` — подклассы наследуют `,c.jsx(n.code,{children:`send()`}),` и `,c.jsx(n.code,{children:`toInitOptions()`}),` и могут передаваться напрямую в `,c.jsx(n.code,{children:`CmsEmail.init(provider)`}),` или `,c.jsx(n.code,{children:`initCmsApi({ email: provider })`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Подклассы передают `,c.jsx(n.code,{children:`CmsNotificationProviderOptions`}),` в `,c.jsx(n.code,{children:`super(options)`}),`. `,c.jsx(n.code,{children:`CmsEmailAbstract`}),` валидирует `,c.jsx(n.code,{children:`options.defaultFrom`}),` сразу после `,c.jsx(n.code,{children:`super(options)`}),` и выбрасывает `,c.jsx(n.code,{children:`cms-email:config`}),` при ошибке.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — необязательные параметры email-провайдера (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`валидация-и-нормализация-email-protected`,children:`Валидация и нормализация email (protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeAttachments(attachments: unknown): CmsNotificationAttachment[] | undefined`}),` — проверяет массив вложений: безопасное непустое `,c.jsx(n.code,{children:`filename`}),`, допустимый `,c.jsx(n.code,{children:`content`}),` (`,c.jsx(n.code,{children:`string | ArrayBufferView | ArrayBuffer`}),`) и отсутствие управляющих символов в `,c.jsx(n.code,{children:`contentType`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: CmsEmailMessage): CmsEmailNormalizedMessage`}),` — валидирует и нормализует `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`replyTo`}),`, `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`attachments`}),`, `,c.jsx(n.code,{children:`group`}),` и `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — нормализует необязательный адрес отправителя или `,c.jsx(n.code,{children:`replyTo`}),`; возвращает `,c.jsx(n.code,{children:`undefined`}),` для пустого значения либо при ошибке и `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — проверяет один email через `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail(recipient, false)`}),` или выбрасывает `,c.jsx(n.code,{children:`cms-email:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Необязательные поля `,c.jsx(n.code,{children:`cc`}),`/`,c.jsx(n.code,{children:`bcc`}),` принимают `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`[]`}),` и опускаются из нормализованного объекта, если пусты. `,c.jsx(n.code,{children:`subject`}),` должен быть непустым и не содержать `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`, а хотя бы одно из полей `,c.jsx(n.code,{children:`text`}),`/`,c.jsx(n.code,{children:`html`}),` — непустым.`]}),`
`,c.jsxs(n.h2,{id:`причины-ошибок-cms-email`,children:[`Причины ошибок (`,c.jsx(n.code,{children:`cms-email`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`config`}),` — некорректный или пустой email в `,c.jsx(n.code,{children:`defaultFrom`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidRecipient`}),` — некорректный или отсутствующий email в `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),` или `,c.jsx(n.code,{children:`replyTo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidMessage`}),` — пустая тема `,c.jsx(n.code,{children:`subject`}),`, отсутствие тела (`,c.jsx(n.code,{children:`text`}),` и `,c.jsx(n.code,{children:`html`}),`), управляющие символы или некорректные вложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`send`}),` — ошибка при выполнении `,c.jsx(n.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};