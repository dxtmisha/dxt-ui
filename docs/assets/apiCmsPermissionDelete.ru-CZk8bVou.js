import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsPermissionDelete - Удаление права доступа CMS`}),`
`,c.jsx(t.h1,{id:`apicmspermissiondelete`,children:c.jsx(t.code,{children:`apiCmsPermissionDelete`})}),`
`,c.jsxs(t.p,{children:[`Проверяет идентификатор `,c.jsx(t.code,{children:`id`}),`, загружает и удаляет соответствующее право доступа CMS через `,c.jsx(t.code,{children:`CmsPermissionItem`}),`, оборачивая результат в стандартный ответ `,c.jsx(t.code,{children:`CmsApiResponse`}),` через `,c.jsx(t.code,{children:`executeCmsApiDelete()`}),`. Защищает системные права доступа от удаления и преобразует ошибки валидации или отсутствия записи в `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionDeleteOptions`}),` — параметры удаляемой записи:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — уникальный идентификатор записи права доступа.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<void>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<undefined>`}),` (`,c.jsx(t.code,{children:`{ status: 'success' }`}),`) при успешном удалении записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`), если `,c.jsx(t.code,{children:`id`}),` невалиден, запись не найдена, удаление системного права запрещено или возникла ошибка БД.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionDelete } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionDelete({
  id: 24
})

if (result.status === 'success') {
  console.log('Право доступа удалено')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};