import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useApiPut - Выполнение PUT-запросов`}),`
`,c.jsx(n.h1,{id:`useapiput`,children:c.jsx(n.code,{children:`useApiPut`})}),`
`,c.jsxs(n.p,{children:[`Возвращает объект с состоянием загрузки и методом `,c.jsx(n.code,{children:`send`}),` для выполнения `,c.jsx(n.code,{children:`PUT`}),`-запросов к API. Является удобной оберткой над `,c.jsx(n.code,{children:`useApiRequest`}),` с предустановленным методом `,c.jsx(n.code,{children:`PUT`}),`. Принимает настройки в виде единого объекта `,c.jsx(n.code,{children:`UseApiPutSetup`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setup: UseApiPutSetup`}),` — Объект настроек запроса:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Путь к endpoint API (может быть реактивным).`]}),`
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
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiPut } from '@dxtmisha/functional'

const { loading, send } = useApiPut({
  path: '/api/update',
  action: (data) => console.log('Действие завершено:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateRequestContract: (req) => ({ success: true, ...req }),
  toData: true,
  options: { cache: false }
})

const handleSubmit = async () => {
  const result = await send({ id: 1, name: 'Updated User' })
  console.log('Итоговый результат:', result)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};