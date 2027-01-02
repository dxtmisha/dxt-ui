import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsEmail - Отправка email (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmsemail`,children:`Класс CmsEmail`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsEmail`}),` — это `,c.jsx(t.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для отправки email-сообщений с подключаемыми внешними провайдерами (SMTP, Resend, SendGrid, AWS SES и др.). Повторяет паттерн фасадов `,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsStorage`}),` и `,c.jsx(t.code,{children:`CmsPassword`}),`: если провайдер или обработчик не настроен через `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`send()`}),` не выполняет действий и безопасно возвращает `,c.jsx(t.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное поведение по умолчанию (no-op)`}),` — возвращает `,c.jsx(t.code,{children:`{ sent: false }`}),` без ошибок, если канал не настроен (`,c.jsx(t.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая поддержка провайдеров (один проход)`}),` — принимает либо экземпляр `,c.jsx(t.code,{children:`CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>`}),` (делегируя напрямую в `,c.jsx(t.code,{children:`provider.send()`}),` без двойной нормализации), либо коллбек `,c.jsx(t.code,{children:`CmsEmailSendListener`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная валидация и защита заголовков`}),` — проверяет email-адреса, `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`text`}),`/`,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`attachments`}),` и блокирует `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` через `,c.jsx(t.code,{children:`CmsEmailAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированное состояние канала`}),` — хранит собственную статическую ссылку `,c.jsx(t.code,{children:`provider`}),`, полностью независимую от `,c.jsx(t.code,{children:`CmsSms`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(t.h4,{id:`cmsemailisconfigured`,children:c.jsx(t.code,{children:`CmsEmail.isConfigured`})}),`
`,c.jsx(t.p,{children:`Проверяет, зарегистрирован ли провайдер или обработчик отправки email.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если канал настроен, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

if (CmsEmail.isConfigured()) {
  console.log('Email-транспорт готов к работе')
}
`})}),`
`,c.jsx(t.h4,{id:`cmsemailreset`,children:c.jsx(t.code,{children:`CmsEmail.reset`})}),`
`,c.jsx(t.p,{children:`Сбрасывает подключённый провайдер/обработчик отправки email и отправителя по умолчанию в неактивное состояние.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

CmsEmail.reset()
`})}),`
`,c.jsx(t.h4,{id:`cmsemailinit`,children:c.jsx(t.code,{children:`CmsEmail.init`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует либо экземпляр email-провайдера напрямую (один проход валидации и нормализации, если `,c.jsx(t.code,{children:`defaultFrom`}),` не передан), либо пользовательский обработчик с необязательным адресом отправителя по умолчанию. Передача `,c.jsx(t.code,{children:`undefined`}),` переводит канал в неактивное состояние.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOrListener?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailSendListener`}),` — экземпляр провайдера или функция отправки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — необязательный адрес отправителя по умолчанию (при передаче вместе с провайдером оборачивает его для переопределения отправителя).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`typeof CmsEmail`}),` — ссылку на класс `,c.jsx(t.code,{children:`CmsEmail`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail, initCmsApi } from '@dxtmisha/cms-api'

// 1. Регистрация коллбека с отправителем по умолчанию
CmsEmail.init(
  async (message) => {
    const id = await mailer.send(message)
    return { sent: true, id, provider: 'smtp' }
  },
  'noreply@example.com'
)

// 2. Прямая регистрация провайдера CmsEmailAbstract (один проход нормализации)
CmsEmail.init(emailProvider)

// 3. Или настройка через initCmsApi()
await initCmsApi({ email: emailProvider })
`})}),`
`,c.jsx(t.h3,{id:`отправка`,children:`Отправка`}),`
`,c.jsx(t.h4,{id:`cmsemailsend`,children:c.jsx(t.code,{children:`CmsEmail.send`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, нормализует и отправляет email-сообщение через настроенный провайдер или обработчик. Безопасно возвращает `,c.jsx(t.code,{children:`{ sent: false }`}),`, если канал не настроен.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: CmsEmailMessage`}),` — данные исходящего email-сообщения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — нормализованный результат отправки (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

const result = await CmsEmail.send({
  to: ['user@example.com'],
  subject: 'Сброс пароля',
  text: 'Используйте эту ссылку для сброса пароля.',
  html: '<p>Используйте эту ссылку для сброса пароля.</p>',
  group: 'auth:reset'
})
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsemailmessage`,children:c.jsx(t.code,{children:`CmsEmailMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | readonly string[]`}),` — адрес или список адресов получателей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`from?: string`}),` — необязательный email отправителя (по умолчанию `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subject: string`}),` — обязательная непустая тема без `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — необязательный текст письма (обязательно хотя бы одно из `,c.jsx(t.code,{children:`text`}),` или `,c.jsx(t.code,{children:`html`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html?: string`}),` — необязательное HTML-тело письма.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cc?: string | readonly string[]`}),` — необязательные получатели копии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bcc?: string | readonly string[]`}),` — необязательные получатели скрытой копии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replyTo?: string`}),` — необязательный адрес для ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attachments?: CmsNotificationAttachment[]`}),` — необязательные вложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа уведомления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные пользовательские метаданные.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsemailnormalizedmessage`,children:c.jsx(t.code,{children:`CmsEmailNormalizedMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Те же поля, что и в `,c.jsx(t.code,{children:`CmsEmailMessage`}),`, где `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc?`}),`, `,c.jsx(t.code,{children:`bcc?`}),` нормализованы и дедуплицированы в `,c.jsx(t.code,{children:`string[]`}),`, `,c.jsx(t.code,{children:`group`}),` приведён к `,c.jsx(t.code,{children:`string | undefined`}),`, а `,c.jsx(t.code,{children:`metadata`}),` очищены.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsemailsendlistener`,children:c.jsx(t.code,{children:`CmsEmailSendListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(message: CmsEmailNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — сигнатура коллбека для отправки нормализованного email.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};