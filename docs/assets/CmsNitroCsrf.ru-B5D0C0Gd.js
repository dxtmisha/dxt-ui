import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsNitroCsrf - Класс CSRF-защиты Nitro`}),`
`,c.jsxs(n.h1,{id:`класс-cmsnitrocsrf`,children:[`Класс `,c.jsx(n.code,{children:`CmsNitroCsrf`})]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsNitroCsrf`}),` — это статический `,c.jsx(n.strong,{children:`HTTP-защитник (Security Guard)`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),`, защищающий изменяющие маршруты Nitro / H3 (`,c.jsx(n.code,{children:`POST`}),`, `,c.jsx(n.code,{children:`PUT`}),`, `,c.jsx(n.code,{children:`PATCH`}),`, `,c.jsx(n.code,{children:`DELETE`}),`) путём проверки заголовков `,c.jsx(n.code,{children:`Origin`}),`, `,c.jsx(n.code,{children:`Referer`}),` и `,c.jsx(n.code,{children:`Sec-Fetch-Site`}),`.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пропуск безопасных методов`}),` — автоматически разрешает методы чтения (`,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`HEAD`}),`, `,c.jsx(n.code,{children:`OPTIONS`}),`) через `,c.jsx(n.code,{children:`isSafeMethod()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкая валидация источника`}),` — сверяет origin запроса с белым списком `,c.jsx(n.code,{children:`allowedOrigins`}),` или с целевым заголовком `,c.jsx(n.code,{children:`X-Forwarded-Host`}),` / `,c.jsx(n.code,{children:`Host`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита по браузерным заголовкам`}),` — при активной проверке блокирует запросы с `,c.jsx(n.code,{children:`Sec-Fetch-Site: cross-site`}),`, а также отклоняет не-HTTP схемы и `,c.jsx(n.code,{children:`'null'`}),` origin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация путей`}),` — по умолчанию защищает маршруты `,c.jsx(n.code,{children:`/api`}),` и поддерживает правила `,c.jsx(n.code,{children:`includePaths`}),` (`,c.jsx(n.code,{children:`[]`}),` для всех путей) и `,c.jsx(n.code,{children:`excludePaths`}),` в виде строковых префиксов (с нормализацией завершающего слеша) или `,c.jsx(n.code,{children:`RegExp`}),` (со сбросом `,c.jsx(n.code,{children:`lastIndex`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированные ошибки`}),` — фиксирует нарушения в `,c.jsx(n.code,{children:`ErrorCenter`}),` в группе `,c.jsx(n.code,{children:`CMS_NITRO_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-nitro'`}),`) и выбрасывает HTTP `,c.jsx(n.code,{children:`403`}),` `,c.jsx(n.code,{children:`HTTPError`}),` в формате `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`методы-проверки`,children:`Методы проверки`}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfissafemethod`,children:c.jsx(n.code,{children:`CmsNitroCsrf.isSafeMethod`})}),`
`,c.jsx(n.p,{children:`Проверяет, является ли HTTP-метод безопасным (только чтение) и освобождённым от проверки CSRF.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — HTTP-метод запроса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` для `,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`HEAD`}),` или `,c.jsx(n.code,{children:`OPTIONS`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.isSafeMethod('get') // true
CmsNitroCsrf.isSafeMethod('POST') // false
`})}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfisvalid`,children:c.jsx(n.code,{children:`CmsNitroCsrf.isValid`})}),`
`,c.jsxs(n.p,{children:[`Проверяет без выбрасывания исключений, проходит ли входящее событие Nitro `,c.jsx(n.code,{children:`HTTPEvent`}),` или Fetch `,c.jsx(n.code,{children:`Request`}),` валидацию CSRF.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: HTTPEvent | Request`}),` — входящее событие Nitro / H3 или Web `,c.jsx(n.code,{children:`Request`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroCsrfOptions`}),` — необязательные правила проверки CSRF (`,c.jsx(n.code,{children:`allowedOrigins`}),`, `,c.jsx(n.code,{children:`allowSameHost`}),`, `,c.jsx(n.code,{children:`checkSecFetchSite`}),`, `,c.jsx(n.code,{children:`includePaths`}),`, `,c.jsx(n.code,{children:`excludePaths`}),`, `,c.jsx(n.code,{children:`message`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если метод безопасный, путь исключён или источник доверенный.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

const allowed = CmsNitroCsrf.isValid(event, {
  allowedOrigins: ['https://admin.example.com'],
  excludePaths: ['/api/webhooks']
})
`})}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfverify`,children:c.jsx(n.code,{children:`CmsNitroCsrf.verify`})}),`
`,c.jsxs(n.p,{children:[`Выполняет строгую проверку CSRF для входящего события Nitro `,c.jsx(n.code,{children:`HTTPEvent`}),` или `,c.jsx(n.code,{children:`Request`}),`. При нарушении логирует событие в `,c.jsx(n.code,{children:`ErrorCenter`}),` и выбрасывает HTTP `,c.jsx(n.code,{children:`403 Forbidden`}),` `,c.jsx(n.code,{children:`HTTPError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: HTTPEvent | Request`}),` — входящее событие Nitro / H3 или Web `,c.jsx(n.code,{children:`Request`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroCsrfOptions`}),` — необязательные правила проверки CSRF.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.verify(event, {
  includePaths: ['/api/cms'],
  message: 'Кросс-доменный запрос отклонён'
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};