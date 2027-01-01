import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsSmsAbstract - Базовый SMS-провайдер (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmssmsabstract`,children:`Класс CmsSmsAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsSmsAbstract`}),` наследует `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` и является `,c.jsx(n.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для адаптеров отправки SMS (Twilio, Vonage, AWS SNS и др.). Он задаёт `,c.jsx(n.code,{children:`CMS_SMS_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-sms'`}),`), проверяет и нормализует номера телефонов получателей в формат цифр E.164 через `,c.jsx(n.code,{children:`CmsVerification.normalizePhone()`}),`, требует непустой `,c.jsx(n.code,{children:`text`}),` и поддерживает буквенно-цифровые Sender ID с защитой от управляющих символов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация телефонов E.164`}),` — очищает символы форматирования и проверяет номера через `,c.jsx(n.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` (только цифры без ведущего `,c.jsx(n.code,{children:`+`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка буквенно-цифрового Sender ID`}),` — допускает как номера телефонов, так и текстовые идентификаторы отправителя (например, `,c.jsx(n.code,{children:`'DXT-CMS'`}),`) в `,c.jsx(n.code,{children:`from`}),` и `,c.jsx(n.code,{children:`defaultFrom`}),`, отклоняя `,c.jsx(n.code,{children:`CR`}),`, `,c.jsx(n.code,{children:`LF`}),` и `,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка текста сообщения`}),` — обрезает пробелы в `,c.jsx(n.code,{children:`text`}),` и выбрасывает `,c.jsx(n.code,{children:`cms-sms:invalidMessage`}),`, если текст отсутствует или пуст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая регистрация`}),` — подклассы наследуют `,c.jsx(n.code,{children:`send()`}),` и `,c.jsx(n.code,{children:`toInitOptions()`}),` и могут передаваться напрямую в `,c.jsx(n.code,{children:`CmsSms.init(provider)`}),` или `,c.jsx(n.code,{children:`initCmsApi({ sms: provider })`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Подклассы передают `,c.jsx(n.code,{children:`CmsNotificationProviderOptions`}),` в `,c.jsx(n.code,{children:`super(options)`}),`. `,c.jsx(n.code,{children:`CmsSmsAbstract`}),` валидирует `,c.jsx(n.code,{children:`options.defaultFrom`}),` сразу после `,c.jsx(n.code,{children:`super(options)`}),` и выбрасывает `,c.jsx(n.code,{children:`cms-sms:config`}),`, если значение пустое или содержит управляющие символы.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — необязательные параметры SMS-провайдера (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`валидация-и-нормализация-sms-protected`,children:`Валидация и нормализация SMS (protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: CmsSmsMessage): CmsSmsNormalizedMessage`}),` — валидирует и нормализует `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`group`}),` и `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — проверяет один номер телефона через `,c.jsx(n.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` или выбрасывает `,c.jsx(n.code,{children:`cms-sms:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Повторяющиеся номера, приводящиеся к одной строке цифр (например, `,c.jsx(n.code,{children:`'+84 90 123 4567'`}),` и `,c.jsx(n.code,{children:`'84901234567'`}),`), автоматически дедуплицируются за `,c.jsx(n.code,{children:`O(n)`}),`.`]}),`
`,c.jsxs(n.h2,{id:`причины-ошибок-cms-sms`,children:[`Причины ошибок (`,c.jsx(n.code,{children:`cms-sms`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`config`}),` — пустой `,c.jsx(n.code,{children:`defaultFrom`}),` или управляющие символы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidRecipient`}),` — некорректный/пустой телефон получателя либо `,c.jsx(n.code,{children:`from`}),` с `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidMessage`}),` — отсутствующий или пустой `,c.jsx(n.code,{children:`text`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`send`}),` — ошибка при выполнении `,c.jsx(n.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};