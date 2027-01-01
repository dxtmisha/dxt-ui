import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListSearchAbstract - Текстовый поиск для списка (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdblistsearchabstract`,children:`Класс CmsDbListSearchAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет текстовый поиск без учёта регистра SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`) по колонкам, заданным в наследнике.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализованное состояние поиска`}),` — хранит `,c.jsx(t.code,{children:`search`}),` отдельно от пользовательских `,c.jsx(t.code,{children:`whereConditions`}),`, автоматически обрезает пробелы и сбрасывает пустые или нестроковые значения в `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное экранирование`}),` — экранирует спецсимволы шаблонов `,c.jsx(t.code,{children:`LIKE`}),` (`,c.jsx(t.code,{children:`%`}),`, `,c.jsx(t.code,{children:`_`}),`, `,c.jsx(t.code,{children:`\\`}),`) через `,c.jsx(t.code,{children:`escapeCmsSearchPattern()`}),` перед построением `,c.jsx(t.code,{children:`OR (col ILIKE '%pattern%')`}),` по колонкам из `,c.jsx(t.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Композиция WHERE и сброс`}),` — переопределяет `,c.jsx(t.code,{children:`getWhereCondition()`}),` через `,c.jsx(t.code,{children:`combineWhereConditions()`}),` и `,c.jsx(t.code,{children:`reset()`}),` для очистки `,c.jsx(t.code,{children:`search`}),` вместе со всем унаследованным состоянием запроса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`getsearch`,children:c.jsx(t.code,{children:`getSearch`})}),`
`,c.jsxs(t.p,{children:[`Возвращает активную очищенную строку поиска или `,c.jsx(t.code,{children:`undefined`}),`, если поиск не задан.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — активная строка поиска или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const query = list.getSearch()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Переопределяет `,c.jsx(t.code,{children:`CmsDbListWhereAbstract.getWhereCondition()`}),`, объединяя базовые `,c.jsx(t.code,{children:`whereConditions`}),` с предикатом `,c.jsx(t.code,{children:`ILIKE`}),`, если `,c.jsx(t.code,{children:`search`}),` и `,c.jsx(t.code,{children:`getSearchColumns()`}),` не пусты.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — объединённый SQL-предикат или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setSearch('admin').getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setsearch`,children:c.jsx(t.code,{children:`setSearch`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает строку поиска (с удалением крайних пробелов) или сбрасывает её в `,c.jsx(t.code,{children:`undefined`}),`, если строка пустая, состоит из пробелов или не является строкой.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — строка поискового запроса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const matches = await list
  .setSearch('operator')
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Сбрасывает активный поиск в `,c.jsx(t.code,{children:`undefined`}),` и вызывает `,c.jsx(t.code,{children:`super.reset()`}),` для очистки унаследованных фильтров, сортировки, пагинации и проекции колонок.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(t.h4,{id:`getsearchcolumns`,children:c.jsx(t.code,{children:`getSearchColumns`})}),`
`,c.jsxs(t.p,{children:[`Возвращает список текстовых колонок Drizzle для поиска через `,c.jsx(t.code,{children:`ILIKE`}),` при активном `,c.jsx(t.code,{children:`search`}),`. По умолчанию возвращает `,c.jsx(t.code,{children:`[]`}),` и переопределяется в менеджерах таблиц.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly PgColumn[]`}),` — список колонок для поиска.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getSearchColumns(): readonly PgColumn[] {
  return [roles.code, roles.name, roles.description]
}
`})}),`
`,c.jsx(t.h4,{id:`getsearchcondition`,children:c.jsx(t.code,{children:`getSearchCondition`})}),`
`,c.jsxs(t.p,{children:[`Формирует SQL-условие `,c.jsx(t.code,{children:`OR (col ILIKE '%pattern%')`}),` без учёта регистра для активного `,c.jsx(t.code,{children:`search`}),` по колонкам из `,c.jsx(t.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — SQL-предикат поиска или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const searchPredicate = this.getSearchCondition()
`})}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы, внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — проекция колонок (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — пагинация (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — композиция SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — композиция SQL `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — текстовый поиск SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};