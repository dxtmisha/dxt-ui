import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsNotificationAbstract - Базовый провайдер уведомлений (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsnotificationabstract`,children:`Класс CmsNotificationAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` наследует `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` и является `,c.jsx(t.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, реализующим `,c.jsx(t.code,{children:`CmsNotificationProvider`}),` для адаптеров отправки email и SMS (`,c.jsx(t.code,{children:`CmsEmailAbstract`}),`, `,c.jsx(t.code,{children:`CmsSmsAbstract`}),`). Он предоставляет единый API `,c.jsx(t.code,{children:`send()`}),` и `,c.jsx(t.code,{children:`toInitOptions()`}),`, нормализацию и дедупликацию получателей за `,c.jsx(t.code,{children:`O(n)`}),`, защиту от управляющих символов (`,c.jsx(t.code,{children:`CR`}),`, `,c.jsx(t.code,{children:`LF`}),`, `,c.jsx(t.code,{children:`NUL`}),`), подстановку `,c.jsx(t.code,{children:`defaultFrom`}),`, очистку `,c.jsx(t.code,{children:`metadata`}),`, нормализацию результата и маршрутизацию ошибок через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Единый контракт `,c.jsx(t.code,{children:`CmsNotificationProvider`})]}),` — реализует `,c.jsx(t.code,{children:`send()`}),` и `,c.jsx(t.code,{children:`toInitOptions()`}),`, привязывая `,c.jsx(t.code,{children:`send`}),` в конструкторе, чтобы экземпляр провайдера можно было передавать напрямую в `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`CmsSms.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi()`}),` с одним проходом валидации и нормализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Защита от управляющих символов (`,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`)`]}),` — отклоняет небезопасные символы `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),` и `,c.jsx(t.code,{children:`\\0`}),` через `,c.jsx(t.code,{children:`hasControlCharacters()`}),` в `,c.jsx(t.code,{children:`normalizeOptionalSender()`}),` и переопределениях каналов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Дедупликация получателей за `,c.jsx(t.code,{children:`O(n)`})]}),` — преобразует одиночного получателя или массив через `,c.jsx(t.code,{children:`toArray()`}),` и удаляет дубликаты с помощью `,c.jsx(t.code,{children:`Set<string>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализованный результат и безопасные метаданные`}),` — приводит `,c.jsx(t.code,{children:`void`}),`, `,c.jsx(t.code,{children:`boolean`}),` и частичный `,c.jsx(t.code,{children:`CmsNotificationResult`}),` к строгому объекту `,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`, отбрасывая пробельные `,c.jsx(t.code,{children:`id`}),`/`,c.jsx(t.code,{children:`provider`}),` и очищая `,c.jsx(t.code,{children:`metadata`}),` от ключей prototype pollution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разделение ошибок`}),` — сохраняет точные коды ошибок валидации (`,c.jsx(t.code,{children:`invalidRecipient`}),`, `,c.jsx(t.code,{children:`invalidMessage`}),`, `,c.jsx(t.code,{children:`config`}),`), а неожиданные исключения транспорта маршрутизирует через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` с кодом `,c.jsx(t.code,{children:`'send'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Подклассы вызывают `,c.jsx(t.code,{children:`super(options)`}),` и затем `,c.jsx(t.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` после инициализации поля `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — необязательные параметры провайдера (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`send`,children:c.jsx(t.code,{children:`send`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, что `,c.jsx(t.code,{children:`message`}),` является обычным объектом, нормализует его через `,c.jsx(t.code,{children:`normalizeMessage()`}),`, вызывает `,c.jsx(t.code,{children:`sendRaw()`}),` и возвращает нормализованный `,c.jsx(t.code,{children:`CmsNotificationResult`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: TMessage`}),` — исходящее сообщение уведомления.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — нормализованный результат отправки (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await provider.send({
  to: 'user@example.com',
  text: 'Привет!'
})
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Возвращает привязанные параметры инициализации, совместимые с `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`CmsSms.init()`}),` и `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`{ send: CmsNotificationSendListener<TNormalized>; defaultFrom?: string }`}),` — привязанную функцию `,c.jsx(t.code,{children:`send`}),` и необязательный нормализованный `,c.jsx(t.code,{children:`defaultFrom`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = provider.toInitOptions()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasControlCharacters(value: string): boolean`}),` — проверяет, содержит ли строка `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),` или `,c.jsx(t.code,{children:`\\0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDefaultFrom(value: unknown): void`}),` — проверяет и сохраняет `,c.jsx(t.code,{children:`this.defaultFrom`}),` после инициализации `,c.jsx(t.code,{children:`errorGroup`}),` в подклассе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — обрезает пробелы в поле отправителя и отклоняет управляющие символы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipients(recipients: CmsNotificationRecipient | null | undefined, required?: boolean): string[]`}),` — нормализует и дедуплицирует получателей за `,c.jsx(t.code,{children:`O(n)`}),`; при `,c.jsx(t.code,{children:`required = false`}),` трактует `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` как пустой список.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeResult(result: CmsNotificationResult | boolean | void): CmsNotificationResult`}),` — преобразует `,c.jsx(t.code,{children:`void`}),` (`,c.jsx(t.code,{children:`{ sent: true }`}),`), `,c.jsx(t.code,{children:`boolean`}),` или объект в строгий `,c.jsx(t.code,{children:`CmsNotificationResult`}),`, отбрасывая пробельные `,c.jsx(t.code,{children:`id`}),`/`,c.jsx(t.code,{children:`provider`}),` и очищая `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveDefaultFrom(value: unknown): string`}),` — валидирует `,c.jsx(t.code,{children:`defaultFrom`}),` без лишней ошибки `,c.jsx(t.code,{children:`invalidRecipient`}),`, выбрасывая `,c.jsx(t.code,{children:`'config'`}),` при некорректном значении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveFrom(from: unknown): string | undefined`}),` — отдаёт приоритет явному `,c.jsx(t.code,{children:`message.from`}),` перед `,c.jsx(t.code,{children:`this.defaultFrom`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sanitizeMetadata(metadata: unknown): Record<string, unknown> | undefined`}),` — очищает необязательные метаданные через `,c.jsx(t.code,{children:`CmsVerification.normalizeMetadata()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`абстрактные-методы-для-реализации`,children:`Абстрактные методы для реализации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — проверяет и нормализует одного получателя канала или выбрасывает `,c.jsx(t.code,{children:`invalidRecipient`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: TMessage): TNormalized`}),` — проверяет и нормализует исходящее сообщение канала.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendRaw(message: TNormalized): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — выполняет фактическую отправку через внешний транспорт или SDK.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsnotificationprovideroptions`,children:c.jsx(t.code,{children:`CmsNotificationProviderOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — `,c.jsxs(t.em,{children:[`(наследуется от `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`)`]}),` необязательный префикс провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — необязательный адрес или идентификатор отправителя по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsnotificationresult`,children:c.jsx(t.code,{children:`CmsNotificationResult`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sent: boolean`}),` — было ли сообщение принято к отправке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — необязательный идентификатор сообщения у провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — необязательное имя провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные очищенные метаданные провайдера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`порядок-инициализации-конструктора`,children:`Порядок инициализации конструктора`}),`
`,c.jsxs(t.p,{children:[`В TypeScript/ES2022 поля подклассов инициализируются после завершения `,c.jsx(t.code,{children:`super()`}),`, поэтому `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` намеренно `,c.jsx(t.strong,{children:`не`}),` обращается к `,c.jsx(t.code,{children:`this.errorGroup`}),` в своём конструкторе. Подклассы обязаны вызывать `,c.jsx(t.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` сразу после `,c.jsx(t.code,{children:`super(options)`}),`, чтобы ошибки конфигурации регистрировались в группе `,c.jsx(t.code,{children:`errorGroup`}),` конкретного канала.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};