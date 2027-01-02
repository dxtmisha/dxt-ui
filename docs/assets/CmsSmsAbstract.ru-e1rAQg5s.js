import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsSmsAbstract - Базовый SMS-провайдер (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmssmsabstract`,children:`Класс CmsSmsAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsSmsAbstract`}),` наследует `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` и является `,c.jsx(t.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для адаптеров отправки SMS (Twilio, Vonage, AWS SNS и др.). Он задаёт `,c.jsx(t.code,{children:`CMS_SMS_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-sms'`}),`), проверяет и нормализует номера телефонов получателей в формат цифр E.164 через `,c.jsx(t.code,{children:`CmsVerification.normalizePhone()`}),`, требует непустой `,c.jsx(t.code,{children:`text`}),` и поддерживает буквенно-цифровые Sender ID с защитой от управляющих символов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация телефонов E.164`}),` — очищает символы форматирования и проверяет номера через `,c.jsx(t.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` (только цифры без ведущего `,c.jsx(t.code,{children:`+`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка буквенно-цифрового Sender ID`}),` — допускает как номера телефонов, так и текстовые идентификаторы отправителя (например, `,c.jsx(t.code,{children:`'DXT-CMS'`}),`) в `,c.jsx(t.code,{children:`from`}),` и `,c.jsx(t.code,{children:`defaultFrom`}),`, отклоняя `,c.jsx(t.code,{children:`CR`}),`, `,c.jsx(t.code,{children:`LF`}),` и `,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка текста сообщения`}),` — обрезает пробелы в `,c.jsx(t.code,{children:`text`}),` и выбрасывает `,c.jsx(t.code,{children:`cms-sms:invalidMessage`}),`, если текст отсутствует или пуст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая регистрация`}),` — подклассы наследуют `,c.jsx(t.code,{children:`send()`}),` и `,c.jsx(t.code,{children:`toInitOptions()`}),` и могут передаваться напрямую в `,c.jsx(t.code,{children:`CmsSms.init(provider)`}),` или `,c.jsx(t.code,{children:`initCmsApi({ sms: provider })`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Подклассы передают `,c.jsx(t.code,{children:`CmsNotificationProviderOptions`}),` в `,c.jsx(t.code,{children:`super(options)`}),`. `,c.jsx(t.code,{children:`CmsSmsAbstract`}),` валидирует `,c.jsx(t.code,{children:`options.defaultFrom`}),` сразу после `,c.jsx(t.code,{children:`super(options)`}),` и выбрасывает `,c.jsx(t.code,{children:`cms-sms:config`}),`, если значение пустое или содержит управляющие символы.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — необязательные параметры SMS-провайдера (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`валидация-и-нормализация-sms-protected`,children:`Валидация и нормализация SMS (protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: CmsSmsMessage): CmsSmsNormalizedMessage`}),` — валидирует и нормализует `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`group`}),` и `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — проверяет один номер телефона через `,c.jsx(t.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` или выбрасывает `,c.jsx(t.code,{children:`cms-sms:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Повторяющиеся номера, приводящиеся к одной строке цифр (например, `,c.jsx(t.code,{children:`'+84 90 123 4567'`}),` и `,c.jsx(t.code,{children:`'84901234567'`}),`), автоматически дедуплицируются за `,c.jsx(t.code,{children:`O(n)`}),`.`]}),`
`,c.jsxs(t.h2,{id:`причины-ошибок-cms-sms`,children:[`Причины ошибок (`,c.jsx(t.code,{children:`cms-sms`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`config`}),` — пустой `,c.jsx(t.code,{children:`defaultFrom`}),` или управляющие символы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidRecipient`}),` — некорректный/пустой телефон получателя либо `,c.jsx(t.code,{children:`from`}),` с `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidMessage`}),` — отсутствующий или пустой `,c.jsx(t.code,{children:`text`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`send`}),` — ошибка при выполнении `,c.jsx(t.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};