import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListSystemStatusAbstract - Фильтрация списка по системному статусу (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdblistsystemstatusabstract`,children:`Класс CmsDbListSystemStatusAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет фильтрацию по системному статусу `,c.jsx(t.code,{children:`systemStatus`}),` для менеджеров списков, элементы которых наследуют `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Независимое состояние фильтра статуса`}),` — хранит `,c.jsx(t.code,{children:`systemStatus`}),` отдельно от `,c.jsx(t.code,{children:`whereConditions`}),`, поэтому замена или очистка пользовательских условий `,c.jsx(t.code,{children:`WHERE`}),` не сбрасывает фильтр статуса, а смена статуса не оставляет устаревших предикатов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая интеграция с запросами`}),` — переопределяет `,c.jsx(t.code,{children:`getWhereCondition()`}),`, объединяя `,c.jsx(t.code,{children:`super.getWhereCondition()`}),` и `,c.jsx(t.code,{children:`getSystemStatusCondition()`}),` через `,c.jsx(t.code,{children:`and(...)`}),`, что автоматически применяется в `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),` и `,c.jsx(t.code,{children:`hasMore()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Проверка статуса без аллокаций (`,c.jsx(t.code,{children:`isSystemStatus`}),`)`]}),` — валидирует значения за `,c.jsx(t.code,{children:`O(1)`}),` по предвычисленному `,c.jsx(t.code,{children:`Set`}),` значений `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, `,c.jsx(t.code,{children:`'deleted'`}),`), безопасно сбрасывая `,c.jsx(t.code,{children:`undefined`}),` или недопустимые значения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`getsystemstatus`,children:c.jsx(t.code,{children:`getSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Возвращает активный фильтр `,c.jsx(t.code,{children:`systemStatus`}),` для запросов списка или `,c.jsx(t.code,{children:`undefined`}),`, если включены все статусы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsSystemStatus | undefined`}),` — активный фильтр системного статуса или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const status = list.getSystemStatus()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Переопределяет `,c.jsx(t.code,{children:`CmsDbListAbstract.getWhereCondition()`}),`, объединяя базовые `,c.jsx(t.code,{children:`whereConditions`}),` с `,c.jsx(t.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` при активном фильтре статуса.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — объединённый SQL-предикат или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setSystemStatus(CmsSystemStatus.active).getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setsystemstatus`,children:c.jsx(t.code,{children:`setSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает активный фильтр `,c.jsx(t.code,{children:`systemStatus`}),` при валидном значении `,c.jsx(t.code,{children:`CmsSystemStatus`}),`, либо сбрасывает его в `,c.jsx(t.code,{children:`undefined`}),` при `,c.jsx(t.code,{children:`undefined`}),` или недопустимом значении.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — целевой фильтр системного статуса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземляр списка для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const activeItems = await list
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Сбрасывает активный фильтр `,c.jsx(t.code,{children:`systemStatus`}),` в `,c.jsx(t.code,{children:`undefined`}),` и вызывает `,c.jsx(t.code,{children:`super.reset()`}),` для очистки поиска, пользовательских условий `,c.jsx(t.code,{children:`WHERE`}),`, сортировки, пагинации и проекции колонок.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(t.h4,{id:`issystemstatus`,children:c.jsx(t.code,{children:`isSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли значение допустимым `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),` или `,c.jsx(t.code,{children:`'deleted'`}),`). Работает как TypeScript type guard.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — проверяемое значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(t.code,{children:`true`}),`, если значение допустимо, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus сужен до CmsSystemStatus
}
`})}),`
`,c.jsx(t.h4,{id:`getsystemstatuscondition`,children:c.jsx(t.code,{children:`getSystemStatusCondition`})}),`
`,c.jsxs(t.p,{children:[`Формирует предикат Drizzle `,c.jsx(t.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` для активного фильтра статуса или возвращает `,c.jsx(t.code,{children:`undefined`}),`, если фильтр не задан.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — SQL-условие равенства или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const statusPredicate = this.getSystemStatusCondition()
`})}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — проекция колонок (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — пагинация (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — композиция SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — композиция SQL `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — текстовый поиск SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — выполнение запросов, обёртывание элементов, формат `,c.jsx(t.code,{children:`toJSONList()`}),` и `,c.jsx(t.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — фильтр по `,c.jsx(t.code,{children:`systemStatus`}),` (`,c.jsx(t.code,{children:`getSystemStatus`}),`, `,c.jsx(t.code,{children:`setSystemStatus`}),`, `,c.jsx(t.code,{children:`reset`}),`), валидация (`,c.jsx(t.code,{children:`isSystemStatus`}),`) и автоматическая композиция `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};