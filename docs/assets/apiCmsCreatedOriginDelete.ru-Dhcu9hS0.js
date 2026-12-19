import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsCreatedOriginDelete - Удаление источника создания CMS`}),`
`,c.jsx(n.h1,{id:`apicmscreatedorigindelete`,children:c.jsx(n.code,{children:`apiCmsCreatedOriginDelete`})}),`
`,c.jsxs(n.p,{children:[`Проверяет идентификатор `,c.jsx(n.code,{children:`id`}),`, загружает и удаляет соответствующий источник создания CMS через `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),`, оборачивая результат в стандартный ответ `,c.jsx(n.code,{children:`CmsApiResponse`}),` через `,c.jsx(n.code,{children:`executeCmsApiDelete()`}),`. Защищает встроенные системные записи от удаления и преобразует ошибки валидации или отсутствия записи в `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsCreatedOriginDeleteOptions`}),` — параметры удаляемой записи:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — уникальный идентификатор записи источника создания.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<void>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<undefined>`}),` (`,c.jsx(n.code,{children:`{ status: 'success' }`}),`) при успешном удалении записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`), если `,c.jsx(n.code,{children:`id`}),` невалиден, запись не найдена, удаление системной записи запрещено или возникла ошибка БД.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsCreatedOriginDelete } from '@dxtmisha/cms-api'

const result = await apiCmsCreatedOriginDelete({
  id: 12
})

if (result.status === 'success') {
  console.log('Источник создания удалён')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};