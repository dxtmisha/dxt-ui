import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListSearchAbstract - Текстовый поиск для списка (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdblistsearchabstract`,children:`Класс CmsDbListSearchAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет текстовый поиск без учёта регистра SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`) по колонкам, заданным в наследнике.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализованное состояние поиска`}),` — хранит `,c.jsx(n.code,{children:`search`}),` отдельно от пользовательских `,c.jsx(n.code,{children:`whereConditions`}),`, автоматически обрезает пробелы и сбрасывает пустые или нестроковые значения в `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное экранирование`}),` — экранирует спецсимволы шаблонов `,c.jsx(n.code,{children:`LIKE`}),` (`,c.jsx(n.code,{children:`%`}),`, `,c.jsx(n.code,{children:`_`}),`, `,c.jsx(n.code,{children:`\\`}),`) через `,c.jsx(n.code,{children:`escapeCmsSearchPattern()`}),` перед построением `,c.jsx(n.code,{children:`OR (col ILIKE '%pattern%')`}),` по колонкам из `,c.jsx(n.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Композиция WHERE и сброс`}),` — переопределяет `,c.jsx(n.code,{children:`getWhereCondition()`}),` через `,c.jsx(n.code,{children:`combineWhereConditions()`}),` и `,c.jsx(n.code,{children:`reset()`}),` для очистки `,c.jsx(n.code,{children:`search`}),` вместе со всем унаследованным состоянием запроса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`getsearch`,children:c.jsx(n.code,{children:`getSearch`})}),`
`,c.jsxs(n.p,{children:[`Возвращает активную очищенную строку поиска или `,c.jsx(n.code,{children:`undefined`}),`, если поиск не задан.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — активная строка поиска или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const query = list.getSearch()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Переопределяет `,c.jsx(n.code,{children:`CmsDbListWhereAbstract.getWhereCondition()`}),`, объединяя базовые `,c.jsx(n.code,{children:`whereConditions`}),` с предикатом `,c.jsx(n.code,{children:`ILIKE`}),`, если `,c.jsx(n.code,{children:`search`}),` и `,c.jsx(n.code,{children:`getSearchColumns()`}),` не пусты.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — объединённый SQL-предикат или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setSearch('admin').getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setsearch`,children:c.jsx(n.code,{children:`setSearch`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает строку поиска (с удалением крайних пробелов) или сбрасывает её в `,c.jsx(n.code,{children:`undefined`}),`, если строка пустая, состоит из пробелов или не является строкой.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — строка поискового запроса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const matches = await list
  .setSearch('operator')
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Сбрасывает активный поиск в `,c.jsx(n.code,{children:`undefined`}),` и вызывает `,c.jsx(n.code,{children:`super.reset()`}),` для очистки унаследованных фильтров, сортировки, пагинации и проекции колонок.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(n.h4,{id:`getsearchcolumns`,children:c.jsx(n.code,{children:`getSearchColumns`})}),`
`,c.jsxs(n.p,{children:[`Возвращает список текстовых колонок Drizzle для поиска через `,c.jsx(n.code,{children:`ILIKE`}),` при активном `,c.jsx(n.code,{children:`search`}),`. По умолчанию возвращает `,c.jsx(n.code,{children:`[]`}),` и переопределяется в менеджерах таблиц.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly PgColumn[]`}),` — список колонок для поиска.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getSearchColumns(): readonly PgColumn[] {
  return [roles.code, roles.name, roles.description]
}
`})}),`
`,c.jsx(n.h4,{id:`getsearchcondition`,children:c.jsx(n.code,{children:`getSearchCondition`})}),`
`,c.jsxs(n.p,{children:[`Формирует SQL-условие `,c.jsx(n.code,{children:`OR (col ILIKE '%pattern%')`}),` без учёта регистра для активного `,c.jsx(n.code,{children:`search`}),` по колонкам из `,c.jsx(n.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — SQL-предикат поиска или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const searchPredicate = this.getSearchCondition()
`})}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы, внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — проекция колонок (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — пагинация (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — композиция SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — композиция SQL `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — текстовый поиск SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};