import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useApiRequest - Выполнение запросов`}),`
`,c.jsx(n.h1,{id:`useapirequest`,children:c.jsx(n.code,{children:`useApiRequest`})}),`
`,c.jsxs(n.p,{children:[`Возвращает объект с состоянием загрузки и методом `,c.jsx(n.code,{children:`send`}),` для выполнения запросов к API. Принимает настройки в виде единого объекта `,c.jsx(n.code,{children:`UseApiRequestSetup`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setup: UseApiRequestSetup`}),` — Объект настроек запроса:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Путь к endpoint API (может быть реактивным).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethodItem`}),` — HTTP метод для запроса. По умолчанию `,c.jsx(n.code,{children:`ApiMethodItem.post`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Колбэк после получения и обработки данных ответа, независимо от успешности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Колбэк для успешного ответа по проверке `,c.jsx(n.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Колбэк для ошибочного ответа или результата валидации. При ошибке сети передаются `,c.jsx(n.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T) => Return`}),` — Функция трансформации ответа от сервера перед возвращением или передачей в `,c.jsx(n.code,{children:`action`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — Функция валидации контракта отправляемого запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — Функция валидации контракта полученного ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — хранилище контрактов ошибок ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Извлекать ли поле `,c.jsx(n.code,{children:`data`}),` из ответа. По умолчанию `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — Дополнительные опции запроса (объект параметров `,c.jsx(n.code,{children:`ApiFetch`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — Экземпляр API, используемый для выполнения запроса. По умолчанию `,c.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
Объект со следующими свойствами:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, пока выполняется хотя бы один вызов `,c.jsx(n.code,{children:`send`}),`, включая валидацию и ожидаемые колбэки. Параллельные вызовы разрешены; `,c.jsx(n.code,{children:`false`}),` устанавливается после завершения всех вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`send(request?: Request): Promise<Return | undefined>`}),` — Проверяет контракты запроса и ответа, применяет трансформацию и при получении данных ответа ожидает `,c.jsx(n.code,{children:`action`}),`, затем соответствующий колбэк результата. При ошибке валидации запроса вызывается только `,c.jsx(n.code,{children:`actionError`}),`; при ошибке сети вызывается `,c.jsx(n.code,{children:`actionError(undefined, error)`}),`, а метод возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`объект-apioptions`,children:`Объект ApiOptions`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiOptions`}),` — может принимать строку с названием `,c.jsx(n.code,{children:`method`}),` (например, `,c.jsx(n.code,{children:`'GET'`}),`) или объект типа `,c.jsx(n.code,{children:`ApiFetch`}),`. Поля объекта `,c.jsx(n.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — путь к endpoint-скрипту относительно базового URL (например: `,c.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull?: string`}),` — полный URL запроса. Если указан, игнорирует `,c.jsx(n.code,{children:`api`}),` и `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: boolean`}),` — добавлять ли базовый URL перед `,c.jsx(n.code,{children:`path`}),`. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethod`}),` — HTTP-метод (`,c.jsx(n.code,{children:`'GET'`}),`, `,c.jsx(n.code,{children:`'POST'`}),`, `,c.jsx(n.code,{children:`'PUT'`}),`, `,c.jsx(n.code,{children:`'DELETE'`}),`). По умолчанию: `,c.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — тело запроса (для POST/PUT) или query-параметры (для GET). Передается как JSON или `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — дополнительные заголовки запроса. `,c.jsx(n.code,{children:`null`}),` — отключить все заголовки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — значение `,c.jsx(n.code,{children:`Content-Type`}),`. По умолчанию: `,c.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`auth?: boolean`}),` — добавить заголовки аутентификации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, автоматически разворачивает `,c.jsx(n.code,{children:`data`}),` из обертки `,c.jsx(n.code,{children:`{ data: ... }`}),`. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hideError?: boolean`}),` — подавляет вывод ошибок в `,c.jsx(n.code,{children:`console.error`}),` при сбое. По умолчанию: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation?: boolean`}),` — запускать ли глобальный хук `,c.jsx(n.code,{children:`setPreparation`}),` до этого запроса. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd?: boolean`}),` — запускать ли глобальный хук `,c.jsx(n.code,{children:`setEnd`}),` после ответа. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — обработчик ответа вместо стандартного чтения JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: RequestInit`}),` — дополнительные опции для нативного `,c.jsx(n.code,{children:`fetch()`}),` (CORS, режим кеша и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — контроллер для отмены запроса.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiRequest } from '@dxtmisha/functional'
import { ApiMethodItem } from '@dxtmisha/functional-basic'

const { loading, send } = useApiRequest({
  path: '/api/submit',
  method: ApiMethodItem.post,
  action: (data) => console.log('Действие завершено:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateRequestContract: (req) => ({ success: true, ...req }),
  validateResponseContract: (res) => ({ success: true, ...res }),
  toData: true,
  options: { cache: false }
})

const handleSubmit = async () => {
  const result = await send({ name: 'User' })
  console.log('Итоговый результат:', result)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};