import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsPermissionManager - Менеджер списка прав доступа`}),`
`,c.jsx(n.h1,{id:`класс-cmspermissionmanager`,children:`Класс CmsPermissionManager`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsPermissionManager`}),` управляет коллекциями записей `,c.jsx(n.strong,{children:`прав доступа CMS`}),`, привязанными к схеме Drizzle `,c.jsx(n.code,{children:`permissions`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<typeof permissions, CmsPermission, CmsPermissionItem>`}),`, оборачивает результаты выборки в экземпляры `,c.jsx(n.code,{children:`CmsPermissionItem`}),` с тем же `,c.jsx(n.code,{children:`CmsDbInstance`}),` и маршрутизирует ошибки запросов в группу `,c.jsx(n.code,{children:`'cms-permission'`}),` (`,c.jsx(n.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пагинация и фильтрация списков`}),` — наследует цепочечные `,c.jsx(n.code,{children:`setLimit()`}),`, `,c.jsx(n.code,{children:`setOffset()`}),`, `,c.jsx(n.code,{children:`setPage()`}),`, `,c.jsx(n.code,{children:`setOrderBy()`}),`, `,c.jsx(n.code,{children:`addOrderBy()`}),`, `,c.jsx(n.code,{children:`setSelect()`}),`, `,c.jsx(n.code,{children:`setSearch()`}),` (по полям `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),`), `,c.jsx(n.code,{children:`setSystemStatus()`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`setWhereCondition()`}),`, `,c.jsx(n.code,{children:`addWhereCondition()`}),` и `,c.jsx(n.code,{children:`reset()`}),`, а также `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),` и `,c.jsx(n.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое оборачивание записей`}),` — преобразует выбранные строки в экземпляры `,c.jsx(n.code,{children:`CmsPermissionItem`}),`, привязанные к `,c.jsx(n.code,{children:`CmsDbInstance`}),` менеджера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обогащённая асинхронная JSON-сериализация и API-ответы`}),` — наследует `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),` и `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`, включая необязательный снимок `,c.jsx(n.code,{children:`createdOriginData`}),` каждого `,c.jsx(n.code,{children:`CmsPermissionItem`}),` (`,c.jsx(n.code,{children:`CmsDbCreatedOriginJson<CmsPermission>[]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасное внедрение БД`}),` — по умолчанию использует `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(n.code,{children:`ServerStorage`}),`), если пользовательский `,c.jsx(n.code,{children:`CmsDbInstance`}),` не передан.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmspermissionmanager`,children:c.jsx(n.code,{children:`new CmsPermissionManager`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует менеджер списка прав доступа, привязанный к таблице `,c.jsx(n.code,{children:`permissions`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsPermissionManager`}),` — экземпляр менеджера коллекции.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionManager, CmsSystemStatus } from '@dxtmisha/cms-api'

const manager = new CmsPermissionManager()
const activePermissions = await manager
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .setOffset(0)
  .getList()

const total = await manager.getTotal()
const hasMore = await manager.hasMore()
const json = await manager.toJSONByIds([1, 2])
`})}),`
`,c.jsx(n.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Методы выборки`}),`: `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Методы сериализации`}),`: `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Геттеры конфигурации`}),`: `,c.jsx(n.code,{children:`getLimit()`}),`, `,c.jsx(n.code,{children:`getOffset()`}),`, `,c.jsx(n.code,{children:`getPage()`}),`, `,c.jsx(n.code,{children:`getOrderBy()`}),`, `,c.jsx(n.code,{children:`getSelect()`}),`, `,c.jsx(n.code,{children:`getSearch()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сеттеры конфигурации`}),`: `,c.jsx(n.code,{children:`setLimit(limit?)`}),`, `,c.jsx(n.code,{children:`setOffset(offset?)`}),`, `,c.jsx(n.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(n.code,{children:`nextPage(step?)`}),`, `,c.jsx(n.code,{children:`prevPage(step?)`}),`, `,c.jsx(n.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`setSelect(select?)`}),`, `,c.jsx(n.code,{children:`setSearch(search?)`}),`, `,c.jsx(n.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin(code?)`}),`, `,c.jsx(n.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};