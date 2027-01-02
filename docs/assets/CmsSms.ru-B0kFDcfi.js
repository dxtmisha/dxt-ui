import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsSms - Отправка SMS (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmssms`,children:`Класс CmsSms`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsSms`}),` — это `,c.jsx(t.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для отправки SMS-сообщений с подключаемыми внешними провайдерами (Twilio, Vonage, AWS SNS и др.). Повторяет паттерн фасадов `,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsStorage`}),` и `,c.jsx(t.code,{children:`CmsPassword`}),`: если провайдер или обработчик не настроен через `,c.jsx(t.code,{children:`CmsSms.init()`}),`, `,c.jsx(t.code,{children:`send()`}),` не выполняет действий и безопасно возвращает `,c.jsx(t.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное поведение по умолчанию (no-op)`}),` — возвращает `,c.jsx(t.code,{children:`{ sent: false }`}),` без ошибок, если канал не настроен (`,c.jsx(t.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая поддержка провайдеров (один проход)`}),` — принимает либо экземпляр `,c.jsx(t.code,{children:`CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>`}),` (делегируя напрямую в `,c.jsx(t.code,{children:`provider.send()`}),` без двойной нормализации), либо коллбек `,c.jsx(t.code,{children:`CmsSmsSendListener`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация E.164 и защита Sender ID`}),` — нормализует телефоны получателей к строкам цифр E.164 и блокирует `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` в `,c.jsx(t.code,{children:`from`}),`/`,c.jsx(t.code,{children:`defaultFrom`}),` через `,c.jsx(t.code,{children:`CmsSmsAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированное состояние канала`}),` — хранит собственную статическую ссылку `,c.jsx(t.code,{children:`provider`}),`, полностью независимую от `,c.jsx(t.code,{children:`CmsEmail`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(t.h4,{id:`cmssmsisconfigured`,children:c.jsx(t.code,{children:`CmsSms.isConfigured`})}),`
`,c.jsx(t.p,{children:`Проверяет, зарегистрирован ли провайдер или обработчик отправки SMS.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если канал настроен, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

if (CmsSms.isConfigured()) {
  console.log('SMS-транспорт готов к работе')
}
`})}),`
`,c.jsx(t.h4,{id:`cmssmsreset`,children:c.jsx(t.code,{children:`CmsSms.reset`})}),`
`,c.jsx(t.p,{children:`Сбрасывает подключённый провайдер/обработчик отправки SMS и отправителя по умолчанию в неактивное состояние.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

CmsSms.reset()
`})}),`
`,c.jsx(t.h4,{id:`cmssmsinit`,children:c.jsx(t.code,{children:`CmsSms.init`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует либо экземпляр SMS-провайдера напрямую (один проход валидации и нормализации, если `,c.jsx(t.code,{children:`defaultFrom`}),` не передан), либо пользовательский обработчик с необязательным Sender ID или номером отправителя по умолчанию. Передача `,c.jsx(t.code,{children:`undefined`}),` переводит канал в неактивное состояние.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOrListener?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsSendListener`}),` — экземпляр провайдера или функция отправки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — необязательный Sender ID или номер отправителя по умолчанию (при передаче вместе с провайдером оборачивает его для переопределения отправителя).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`typeof CmsSms`}),` — ссылку на класс `,c.jsx(t.code,{children:`CmsSms`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms, initCmsApi } from '@dxtmisha/cms-api'

// 1. Регистрация коллбека с буквенно-цифровым Sender ID
CmsSms.init(
  async (message) => {
    const id = await smsClient.send(message)
    return { sent: true, id, provider: 'twilio' }
  },
  'DXT-CMS'
)

// 2. Прямая регистрация провайдера CmsSmsAbstract (один проход нормализации)
CmsSms.init(smsProvider)

// 3. Или настройка через initCmsApi()
await initCmsApi({ sms: smsProvider })
`})}),`
`,c.jsx(t.h3,{id:`отправка`,children:`Отправка`}),`
`,c.jsx(t.h4,{id:`cmssmssend`,children:c.jsx(t.code,{children:`CmsSms.send`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, нормализует и отправляет SMS-сообщение через настроенный провайдер или обработчик. Безопасно возвращает `,c.jsx(t.code,{children:`{ sent: false }`}),`, если канал не настроен.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: CmsSmsMessage`}),` — данные исходящего SMS-сообщения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — нормализованный результат отправки (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

const result = await CmsSms.send({
  to: '+84 90 123 4567',
  text: 'Ваш код подтверждения: 482910',
  group: 'auth:otp'
})
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmssmsmessage`,children:c.jsx(t.code,{children:`CmsSmsMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | readonly string[]`}),` — номер или список номеров телефонов получателей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`from?: string`}),` — необязательный номер или буквенно-цифровой Sender ID (по умолчанию `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — обязательный непустой текст SMS-сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа уведомления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные пользовательские метаданные.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmssmsnormalizedmessage`,children:c.jsx(t.code,{children:`CmsSmsNormalizedMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Те же поля, что и в `,c.jsx(t.code,{children:`CmsSmsMessage`}),`, где `,c.jsx(t.code,{children:`to`}),` нормализован и дедуплицирован к массиву цифр E.164 `,c.jsx(t.code,{children:`string[]`}),`, `,c.jsx(t.code,{children:`group`}),` приведён к `,c.jsx(t.code,{children:`string | undefined`}),`, а `,c.jsx(t.code,{children:`metadata`}),` очищены.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmssmssendlistener`,children:c.jsx(t.code,{children:`CmsSmsSendListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(message: CmsSmsNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — сигнатура коллбека для отправки нормализованного SMS.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};