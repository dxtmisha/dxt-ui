import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsEmail - Отправка email (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmsemail`,children:`Класс CmsEmail`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsEmail`}),` — это `,c.jsx(n.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для отправки email-сообщений с подключаемыми внешними провайдерами (SMTP, Resend, SendGrid, AWS SES и др.). Повторяет паттерн фасадов `,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsStorage`}),` и `,c.jsx(n.code,{children:`CmsPassword`}),`: если провайдер или обработчик не настроен через `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`send()`}),` не выполняет действий и безопасно возвращает `,c.jsx(n.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное поведение по умолчанию (no-op)`}),` — возвращает `,c.jsx(n.code,{children:`{ sent: false }`}),` без ошибок, если канал не настроен (`,c.jsx(n.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая поддержка провайдеров (один проход)`}),` — принимает либо экземпляр `,c.jsx(n.code,{children:`CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>`}),` (делегируя напрямую в `,c.jsx(n.code,{children:`provider.send()`}),` без двойной нормализации), либо коллбек `,c.jsx(n.code,{children:`CmsEmailSendListener`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная валидация и защита заголовков`}),` — проверяет email-адреса, `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`text`}),`/`,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`attachments`}),` и блокирует `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` через `,c.jsx(n.code,{children:`CmsEmailAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированное состояние канала`}),` — хранит собственную статическую ссылку `,c.jsx(n.code,{children:`provider`}),`, полностью независимую от `,c.jsx(n.code,{children:`CmsSms`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(n.h4,{id:`cmsemailisconfigured`,children:c.jsx(n.code,{children:`CmsEmail.isConfigured`})}),`
`,c.jsx(n.p,{children:`Проверяет, зарегистрирован ли провайдер или обработчик отправки email.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если канал настроен, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

if (CmsEmail.isConfigured()) {
  console.log('Email-транспорт готов к работе')
}
`})}),`
`,c.jsx(n.h4,{id:`cmsemailreset`,children:c.jsx(n.code,{children:`CmsEmail.reset`})}),`
`,c.jsx(n.p,{children:`Сбрасывает подключённый провайдер/обработчик отправки email и отправителя по умолчанию в неактивное состояние.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

CmsEmail.reset()
`})}),`
`,c.jsx(n.h4,{id:`cmsemailinit`,children:c.jsx(n.code,{children:`CmsEmail.init`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует либо экземпляр email-провайдера напрямую (один проход валидации и нормализации, если `,c.jsx(n.code,{children:`defaultFrom`}),` не передан), либо пользовательский обработчик с необязательным адресом отправителя по умолчанию. Передача `,c.jsx(n.code,{children:`undefined`}),` переводит канал в неактивное состояние.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOrListener?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailSendListener`}),` — экземпляр провайдера или функция отправки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — необязательный адрес отправителя по умолчанию (при передаче вместе с провайдером оборачивает его для переопределения отправителя).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`typeof CmsEmail`}),` — ссылку на класс `,c.jsx(n.code,{children:`CmsEmail`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail, initCmsApi } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h3,{id:`отправка`,children:`Отправка`}),`
`,c.jsx(n.h4,{id:`cmsemailsend`,children:c.jsx(n.code,{children:`CmsEmail.send`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, нормализует и отправляет email-сообщение через настроенный провайдер или обработчик. Безопасно возвращает `,c.jsx(n.code,{children:`{ sent: false }`}),`, если канал не настроен.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: CmsEmailMessage`}),` — данные исходящего email-сообщения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — нормализованный результат отправки (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

const result = await CmsEmail.send({
  to: ['user@example.com'],
  subject: 'Сброс пароля',
  text: 'Используйте эту ссылку для сброса пароля.',
  html: '<p>Используйте эту ссылку для сброса пароля.</p>',
  group: 'auth:reset'
})
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsemailmessage`,children:c.jsx(n.code,{children:`CmsEmailMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | readonly string[]`}),` — адрес или список адресов получателей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`from?: string`}),` — необязательный email отправителя (по умолчанию `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subject: string`}),` — обязательная непустая тема без `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — необязательный текст письма (обязательно хотя бы одно из `,c.jsx(n.code,{children:`text`}),` или `,c.jsx(n.code,{children:`html`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html?: string`}),` — необязательное HTML-тело письма.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cc?: string | readonly string[]`}),` — необязательные получатели копии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bcc?: string | readonly string[]`}),` — необязательные получатели скрытой копии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replyTo?: string`}),` — необязательный адрес для ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attachments?: CmsNotificationAttachment[]`}),` — необязательные вложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа уведомления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные пользовательские метаданные.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsemailnormalizedmessage`,children:c.jsx(n.code,{children:`CmsEmailNormalizedMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Те же поля, что и в `,c.jsx(n.code,{children:`CmsEmailMessage`}),`, где `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc?`}),`, `,c.jsx(n.code,{children:`bcc?`}),` нормализованы и дедуплицированы в `,c.jsx(n.code,{children:`string[]`}),`, `,c.jsx(n.code,{children:`group`}),` приведён к `,c.jsx(n.code,{children:`string | undefined`}),`, а `,c.jsx(n.code,{children:`metadata`}),` очищены.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsemailsendlistener`,children:c.jsx(n.code,{children:`CmsEmailSendListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(message: CmsEmailNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — сигнатура коллбека для отправки нормализованного email.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};