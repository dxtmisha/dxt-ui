import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsNotificationAbstract - Базовый провайдер уведомлений (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsnotificationabstract`,children:`Класс CmsNotificationAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` наследует `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` и является `,c.jsx(n.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, реализующим `,c.jsx(n.code,{children:`CmsNotificationProvider`}),` для адаптеров отправки email и SMS (`,c.jsx(n.code,{children:`CmsEmailAbstract`}),`, `,c.jsx(n.code,{children:`CmsSmsAbstract`}),`). Он предоставляет единый API `,c.jsx(n.code,{children:`send()`}),` и `,c.jsx(n.code,{children:`toInitOptions()`}),`, нормализацию и дедупликацию получателей за `,c.jsx(n.code,{children:`O(n)`}),`, защиту от управляющих символов (`,c.jsx(n.code,{children:`CR`}),`, `,c.jsx(n.code,{children:`LF`}),`, `,c.jsx(n.code,{children:`NUL`}),`), подстановку `,c.jsx(n.code,{children:`defaultFrom`}),`, очистку `,c.jsx(n.code,{children:`metadata`}),`, нормализацию результата и маршрутизацию ошибок через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Единый контракт `,c.jsx(n.code,{children:`CmsNotificationProvider`})]}),` — реализует `,c.jsx(n.code,{children:`send()`}),` и `,c.jsx(n.code,{children:`toInitOptions()`}),`, привязывая `,c.jsx(n.code,{children:`send`}),` в конструкторе, чтобы экземпляр провайдера можно было передавать напрямую в `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`CmsSms.init()`}),` или `,c.jsx(n.code,{children:`initCmsApi()`}),` с одним проходом валидации и нормализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Защита от управляющих символов (`,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`)`]}),` — отклоняет небезопасные символы `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),` и `,c.jsx(n.code,{children:`\\0`}),` через `,c.jsx(n.code,{children:`hasControlCharacters()`}),` в `,c.jsx(n.code,{children:`normalizeOptionalSender()`}),` и переопределениях каналов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Дедупликация получателей за `,c.jsx(n.code,{children:`O(n)`})]}),` — преобразует одиночного получателя или массив через `,c.jsx(n.code,{children:`toArray()`}),` и удаляет дубликаты с помощью `,c.jsx(n.code,{children:`Set<string>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализованный результат и безопасные метаданные`}),` — приводит `,c.jsx(n.code,{children:`void`}),`, `,c.jsx(n.code,{children:`boolean`}),` и частичный `,c.jsx(n.code,{children:`CmsNotificationResult`}),` к строгому объекту `,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`, отбрасывая пробельные `,c.jsx(n.code,{children:`id`}),`/`,c.jsx(n.code,{children:`provider`}),` и очищая `,c.jsx(n.code,{children:`metadata`}),` от ключей prototype pollution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разделение ошибок`}),` — сохраняет точные коды ошибок валидации (`,c.jsx(n.code,{children:`invalidRecipient`}),`, `,c.jsx(n.code,{children:`invalidMessage`}),`, `,c.jsx(n.code,{children:`config`}),`), а неожиданные исключения транспорта маршрутизирует через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` с кодом `,c.jsx(n.code,{children:`'send'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Подклассы вызывают `,c.jsx(n.code,{children:`super(options)`}),` и затем `,c.jsx(n.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` после инициализации поля `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — необязательные параметры провайдера (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`send`,children:c.jsx(n.code,{children:`send`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, что `,c.jsx(n.code,{children:`message`}),` является обычным объектом, нормализует его через `,c.jsx(n.code,{children:`normalizeMessage()`}),`, вызывает `,c.jsx(n.code,{children:`sendRaw()`}),` и возвращает нормализованный `,c.jsx(n.code,{children:`CmsNotificationResult`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: TMessage`}),` — исходящее сообщение уведомления.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — нормализованный результат отправки (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await provider.send({
  to: 'user@example.com',
  text: 'Привет!'
})
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Возвращает привязанные параметры инициализации, совместимые с `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`CmsSms.init()`}),` и `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`{ send: CmsNotificationSendListener<TNormalized>; defaultFrom?: string }`}),` — привязанную функцию `,c.jsx(n.code,{children:`send`}),` и необязательный нормализованный `,c.jsx(n.code,{children:`defaultFrom`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = provider.toInitOptions()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasControlCharacters(value: string): boolean`}),` — проверяет, содержит ли строка `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),` или `,c.jsx(n.code,{children:`\\0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDefaultFrom(value: unknown): void`}),` — проверяет и сохраняет `,c.jsx(n.code,{children:`this.defaultFrom`}),` после инициализации `,c.jsx(n.code,{children:`errorGroup`}),` в подклассе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — обрезает пробелы в поле отправителя и отклоняет управляющие символы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipients(recipients: CmsNotificationRecipient | null | undefined, required?: boolean): string[]`}),` — нормализует и дедуплицирует получателей за `,c.jsx(n.code,{children:`O(n)`}),`; при `,c.jsx(n.code,{children:`required = false`}),` трактует `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` как пустой список.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeResult(result: CmsNotificationResult | boolean | void): CmsNotificationResult`}),` — преобразует `,c.jsx(n.code,{children:`void`}),` (`,c.jsx(n.code,{children:`{ sent: true }`}),`), `,c.jsx(n.code,{children:`boolean`}),` или объект в строгий `,c.jsx(n.code,{children:`CmsNotificationResult`}),`, отбрасывая пробельные `,c.jsx(n.code,{children:`id`}),`/`,c.jsx(n.code,{children:`provider`}),` и очищая `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveDefaultFrom(value: unknown): string`}),` — валидирует `,c.jsx(n.code,{children:`defaultFrom`}),` без лишней ошибки `,c.jsx(n.code,{children:`invalidRecipient`}),`, выбрасывая `,c.jsx(n.code,{children:`'config'`}),` при некорректном значении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveFrom(from: unknown): string | undefined`}),` — отдаёт приоритет явному `,c.jsx(n.code,{children:`message.from`}),` перед `,c.jsx(n.code,{children:`this.defaultFrom`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sanitizeMetadata(metadata: unknown): Record<string, unknown> | undefined`}),` — очищает необязательные метаданные через `,c.jsx(n.code,{children:`CmsVerification.normalizeMetadata()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`абстрактные-методы-для-реализации`,children:`Абстрактные методы для реализации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — проверяет и нормализует одного получателя канала или выбрасывает `,c.jsx(n.code,{children:`invalidRecipient`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: TMessage): TNormalized`}),` — проверяет и нормализует исходящее сообщение канала.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendRaw(message: TNormalized): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — выполняет фактическую отправку через внешний транспорт или SDK.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsnotificationprovideroptions`,children:c.jsx(n.code,{children:`CmsNotificationProviderOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — `,c.jsxs(n.em,{children:[`(наследуется от `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`)`]}),` необязательный префикс провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — необязательный адрес или идентификатор отправителя по умолчанию.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsnotificationresult`,children:c.jsx(n.code,{children:`CmsNotificationResult`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sent: boolean`}),` — было ли сообщение принято к отправке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — необязательный идентификатор сообщения у провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — необязательное имя провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные очищенные метаданные провайдера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`порядок-инициализации-конструктора`,children:`Порядок инициализации конструктора`}),`
`,c.jsxs(n.p,{children:[`В TypeScript/ES2022 поля подклассов инициализируются после завершения `,c.jsx(n.code,{children:`super()`}),`, поэтому `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` намеренно `,c.jsx(n.strong,{children:`не`}),` обращается к `,c.jsx(n.code,{children:`this.errorGroup`}),` в своём конструкторе. Подклассы обязаны вызывать `,c.jsx(n.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` сразу после `,c.jsx(n.code,{children:`super(options)`}),`, чтобы ошибки конфигурации регистрировались в группе `,c.jsx(n.code,{children:`errorGroup`}),` конкретного канала.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};