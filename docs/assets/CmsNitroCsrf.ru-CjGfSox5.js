import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsNitroCsrf - Класс CSRF-защиты Nitro`}),`
`,c.jsxs(t.h1,{id:`класс-cmsnitrocsrf`,children:[`Класс `,c.jsx(t.code,{children:`CmsNitroCsrf`})]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsNitroCsrf`}),` — это статический `,c.jsx(t.strong,{children:`HTTP-защитник (Security Guard)`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),`, защищающий изменяющие маршруты Nitro / H3 (`,c.jsx(t.code,{children:`POST`}),`, `,c.jsx(t.code,{children:`PUT`}),`, `,c.jsx(t.code,{children:`PATCH`}),`, `,c.jsx(t.code,{children:`DELETE`}),`) путём проверки заголовков `,c.jsx(t.code,{children:`Origin`}),`, `,c.jsx(t.code,{children:`Referer`}),` и `,c.jsx(t.code,{children:`Sec-Fetch-Site`}),`.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пропуск безопасных методов`}),` — автоматически разрешает методы чтения (`,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`HEAD`}),`, `,c.jsx(t.code,{children:`OPTIONS`}),`) через `,c.jsx(t.code,{children:`isSafeMethod()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкая валидация источника`}),` — сверяет origin запроса с белым списком `,c.jsx(t.code,{children:`allowedOrigins`}),` или с целевым заголовком `,c.jsx(t.code,{children:`X-Forwarded-Host`}),` / `,c.jsx(t.code,{children:`Host`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита по браузерным заголовкам`}),` — при активной проверке блокирует запросы с `,c.jsx(t.code,{children:`Sec-Fetch-Site: cross-site`}),`, а также отклоняет не-HTTP схемы и `,c.jsx(t.code,{children:`'null'`}),` origin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация путей`}),` — по умолчанию защищает маршруты `,c.jsx(t.code,{children:`/api`}),` и поддерживает правила `,c.jsx(t.code,{children:`includePaths`}),` (`,c.jsx(t.code,{children:`[]`}),` для всех путей) и `,c.jsx(t.code,{children:`excludePaths`}),` в виде строковых префиксов (с нормализацией завершающего слеша) или `,c.jsx(t.code,{children:`RegExp`}),` (со сбросом `,c.jsx(t.code,{children:`lastIndex`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированные ошибки`}),` — фиксирует нарушения в `,c.jsx(t.code,{children:`ErrorCenter`}),` в группе `,c.jsx(t.code,{children:`CMS_NITRO_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-nitro'`}),`) и выбрасывает HTTP `,c.jsx(t.code,{children:`403`}),` `,c.jsx(t.code,{children:`HTTPError`}),` в формате `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`методы-проверки`,children:`Методы проверки`}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfissafemethod`,children:c.jsx(t.code,{children:`CmsNitroCsrf.isSafeMethod`})}),`
`,c.jsx(t.p,{children:`Проверяет, является ли HTTP-метод безопасным (только чтение) и освобождённым от проверки CSRF.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — HTTP-метод запроса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` для `,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`HEAD`}),` или `,c.jsx(t.code,{children:`OPTIONS`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.isSafeMethod('get') // true
CmsNitroCsrf.isSafeMethod('POST') // false
`})}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfisvalid`,children:c.jsx(t.code,{children:`CmsNitroCsrf.isValid`})}),`
`,c.jsxs(t.p,{children:[`Проверяет без выбрасывания исключений, проходит ли входящее событие Nitro `,c.jsx(t.code,{children:`HTTPEvent`}),` или Fetch `,c.jsx(t.code,{children:`Request`}),` валидацию CSRF.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: HTTPEvent | Request`}),` — входящее событие Nitro / H3 или Web `,c.jsx(t.code,{children:`Request`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroCsrfOptions`}),` — необязательные правила проверки CSRF (`,c.jsx(t.code,{children:`allowedOrigins`}),`, `,c.jsx(t.code,{children:`allowSameHost`}),`, `,c.jsx(t.code,{children:`checkSecFetchSite`}),`, `,c.jsx(t.code,{children:`includePaths`}),`, `,c.jsx(t.code,{children:`excludePaths`}),`, `,c.jsx(t.code,{children:`message`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если метод безопасный, путь исключён или источник доверенный.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

const allowed = CmsNitroCsrf.isValid(event, {
  allowedOrigins: ['https://admin.example.com'],
  excludePaths: ['/api/webhooks']
})
`})}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfverify`,children:c.jsx(t.code,{children:`CmsNitroCsrf.verify`})}),`
`,c.jsxs(t.p,{children:[`Выполняет строгую проверку CSRF для входящего события Nitro `,c.jsx(t.code,{children:`HTTPEvent`}),` или `,c.jsx(t.code,{children:`Request`}),`. При нарушении логирует событие в `,c.jsx(t.code,{children:`ErrorCenter`}),` и выбрасывает HTTP `,c.jsx(t.code,{children:`403 Forbidden`}),` `,c.jsx(t.code,{children:`HTTPError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: HTTPEvent | Request`}),` — входящее событие Nitro / H3 или Web `,c.jsx(t.code,{children:`Request`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroCsrfOptions`}),` — необязательные правила проверки CSRF.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.verify(event, {
  includePaths: ['/api/cms'],
  message: 'Кросс-доменный запрос отклонён'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};