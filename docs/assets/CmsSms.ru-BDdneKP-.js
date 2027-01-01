import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsSms - Отправка SMS (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmssms`,children:`Класс CmsSms`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsSms`}),` — это `,c.jsx(n.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для отправки SMS-сообщений с подключаемыми внешними провайдерами (Twilio, Vonage, AWS SNS и др.). Повторяет паттерн фасадов `,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsStorage`}),` и `,c.jsx(n.code,{children:`CmsPassword`}),`: если провайдер или обработчик не настроен через `,c.jsx(n.code,{children:`CmsSms.init()`}),`, `,c.jsx(n.code,{children:`send()`}),` не выполняет действий и безопасно возвращает `,c.jsx(n.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное поведение по умолчанию (no-op)`}),` — возвращает `,c.jsx(n.code,{children:`{ sent: false }`}),` без ошибок, если канал не настроен (`,c.jsx(n.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая поддержка провайдеров (один проход)`}),` — принимает либо экземпляр `,c.jsx(n.code,{children:`CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>`}),` (делегируя напрямую в `,c.jsx(n.code,{children:`provider.send()`}),` без двойной нормализации), либо коллбек `,c.jsx(n.code,{children:`CmsSmsSendListener`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация E.164 и защита Sender ID`}),` — нормализует телефоны получателей к строкам цифр E.164 и блокирует `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` в `,c.jsx(n.code,{children:`from`}),`/`,c.jsx(n.code,{children:`defaultFrom`}),` через `,c.jsx(n.code,{children:`CmsSmsAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированное состояние канала`}),` — хранит собственную статическую ссылку `,c.jsx(n.code,{children:`provider`}),`, полностью независимую от `,c.jsx(n.code,{children:`CmsEmail`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(n.h4,{id:`cmssmsisconfigured`,children:c.jsx(n.code,{children:`CmsSms.isConfigured`})}),`
`,c.jsx(n.p,{children:`Проверяет, зарегистрирован ли провайдер или обработчик отправки SMS.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если канал настроен, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

if (CmsSms.isConfigured()) {
  console.log('SMS-транспорт готов к работе')
}
`})}),`
`,c.jsx(n.h4,{id:`cmssmsreset`,children:c.jsx(n.code,{children:`CmsSms.reset`})}),`
`,c.jsx(n.p,{children:`Сбрасывает подключённый провайдер/обработчик отправки SMS и отправителя по умолчанию в неактивное состояние.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

CmsSms.reset()
`})}),`
`,c.jsx(n.h4,{id:`cmssmsinit`,children:c.jsx(n.code,{children:`CmsSms.init`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует либо экземпляр SMS-провайдера напрямую (один проход валидации и нормализации, если `,c.jsx(n.code,{children:`defaultFrom`}),` не передан), либо пользовательский обработчик с необязательным Sender ID или номером отправителя по умолчанию. Передача `,c.jsx(n.code,{children:`undefined`}),` переводит канал в неактивное состояние.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOrListener?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsSendListener`}),` — экземпляр провайдера или функция отправки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — необязательный Sender ID или номер отправителя по умолчанию (при передаче вместе с провайдером оборачивает его для переопределения отправителя).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`typeof CmsSms`}),` — ссылку на класс `,c.jsx(n.code,{children:`CmsSms`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms, initCmsApi } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h3,{id:`отправка`,children:`Отправка`}),`
`,c.jsx(n.h4,{id:`cmssmssend`,children:c.jsx(n.code,{children:`CmsSms.send`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, нормализует и отправляет SMS-сообщение через настроенный провайдер или обработчик. Безопасно возвращает `,c.jsx(n.code,{children:`{ sent: false }`}),`, если канал не настроен.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: CmsSmsMessage`}),` — данные исходящего SMS-сообщения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — нормализованный результат отправки (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

const result = await CmsSms.send({
  to: '+84 90 123 4567',
  text: 'Ваш код подтверждения: 482910',
  group: 'auth:otp'
})
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmssmsmessage`,children:c.jsx(n.code,{children:`CmsSmsMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | readonly string[]`}),` — номер или список номеров телефонов получателей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`from?: string`}),` — необязательный номер или буквенно-цифровой Sender ID (по умолчанию `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — обязательный непустой текст SMS-сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа уведомления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные пользовательские метаданные.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmssmsnormalizedmessage`,children:c.jsx(n.code,{children:`CmsSmsNormalizedMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Те же поля, что и в `,c.jsx(n.code,{children:`CmsSmsMessage`}),`, где `,c.jsx(n.code,{children:`to`}),` нормализован и дедуплицирован к массиву цифр E.164 `,c.jsx(n.code,{children:`string[]`}),`, `,c.jsx(n.code,{children:`group`}),` приведён к `,c.jsx(n.code,{children:`string | undefined`}),`, а `,c.jsx(n.code,{children:`metadata`}),` очищены.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmssmssendlistener`,children:c.jsx(n.code,{children:`CmsSmsSendListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(message: CmsSmsNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — сигнатура коллбека для отправки нормализованного SMS.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};