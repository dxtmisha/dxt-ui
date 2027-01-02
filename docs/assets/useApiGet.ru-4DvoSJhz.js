import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useApiGet - Выполнение GET-запросов`}),`
`,c.jsx(t.h1,{id:`useapiget`,children:c.jsx(t.code,{children:`useApiGet`})}),`
`,c.jsxs(t.p,{children:[`Возвращает объект с состоянием загрузки и методом `,c.jsx(t.code,{children:`send`}),` для выполнения `,c.jsx(t.code,{children:`GET`}),`-запросов к API. Является удобной оберткой над `,c.jsx(t.code,{children:`useApiRequest`}),` с предустановленным методом `,c.jsx(t.code,{children:`GET`}),`. Принимает настройки в виде единого объекта `,c.jsx(t.code,{children:`UseApiGetSetup`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setup: UseApiGetSetup`}),` — Объект настроек запроса:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Путь к endpoint API (может быть реактивным).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Колбэк после получения и обработки данных ответа, независимо от успешности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Колбэк для успешного ответа по проверке `,c.jsx(t.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Колбэк для ошибочного ответа или результата валидации. При ошибке сети передаются `,c.jsx(t.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T) => Return`}),` — Функция трансформации ответа от сервера перед возвращением или передачей в `,c.jsx(t.code,{children:`action`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — Функция валидации контракта отправляемого запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — Функция валидации контракта полученного ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — хранилище контрактов ошибок ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — Извлекать ли поле `,c.jsx(t.code,{children:`data`}),` из ответа. По умолчанию `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — Дополнительные опции запроса (объект параметров `,c.jsx(t.code,{children:`ApiFetch`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — Экземпляр API, используемый для выполнения запроса. По умолчанию `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
Объект со следующими свойствами:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, пока выполняется хотя бы один вызов `,c.jsx(t.code,{children:`send`}),`, включая валидацию и ожидаемые колбэки. Параллельные вызовы разрешены; `,c.jsx(t.code,{children:`false`}),` устанавливается после завершения всех вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`send(request?: Request): Promise<Return | undefined>`}),` — Проверяет контракты запроса и ответа, применяет трансформацию и при получении данных ответа ожидает `,c.jsx(t.code,{children:`action`}),`, затем соответствующий колбэк результата. При ошибке валидации запроса вызывается только `,c.jsx(t.code,{children:`actionError`}),`; при ошибке сети вызывается `,c.jsx(t.code,{children:`actionError(undefined, error)`}),`, а метод возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiGet } from '@dxtmisha/functional'

const { loading, send } = useApiGet({
  path: '/api/data',
  action: (data) => console.log('Действие завершено:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateResponseContract: (res) => ({ success: true, ...res }),
  toData: true,
  options: { cache: 60 } // seconds
})

const fetchData = async () => {
  const result = await send({ id: 1 })
  console.log('Итоговый результат:', result)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};