import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListSystemStatusAbstract - Фильтрация списка по системному статусу (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdblistsystemstatusabstract`,children:`Класс CmsDbListSystemStatusAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет фильтрацию по системному статусу `,c.jsx(n.code,{children:`systemStatus`}),` для менеджеров списков, элементы которых наследуют `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Независимое состояние фильтра статуса`}),` — хранит `,c.jsx(n.code,{children:`systemStatus`}),` отдельно от `,c.jsx(n.code,{children:`whereConditions`}),`, поэтому замена или очистка пользовательских условий `,c.jsx(n.code,{children:`WHERE`}),` не сбрасывает фильтр статуса, а смена статуса не оставляет устаревших предикатов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая интеграция с запросами`}),` — переопределяет `,c.jsx(n.code,{children:`getWhereCondition()`}),`, объединяя `,c.jsx(n.code,{children:`super.getWhereCondition()`}),` и `,c.jsx(n.code,{children:`getSystemStatusCondition()`}),` через `,c.jsx(n.code,{children:`and(...)`}),`, что автоматически применяется в `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),` и `,c.jsx(n.code,{children:`hasMore()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Проверка статуса без аллокаций (`,c.jsx(n.code,{children:`isSystemStatus`}),`)`]}),` — валидирует значения за `,c.jsx(n.code,{children:`O(1)`}),` по предвычисленному `,c.jsx(n.code,{children:`Set`}),` значений `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`), безопасно сбрасывая `,c.jsx(n.code,{children:`undefined`}),` или недопустимые значения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`getsystemstatus`,children:c.jsx(n.code,{children:`getSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Возвращает активный фильтр `,c.jsx(n.code,{children:`systemStatus`}),` для запросов списка или `,c.jsx(n.code,{children:`undefined`}),`, если включены все статусы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsSystemStatus | undefined`}),` — активный фильтр системного статуса или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const status = list.getSystemStatus()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Переопределяет `,c.jsx(n.code,{children:`CmsDbListAbstract.getWhereCondition()`}),`, объединяя базовые `,c.jsx(n.code,{children:`whereConditions`}),` с `,c.jsx(n.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` при активном фильтре статуса.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — объединённый SQL-предикат или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setSystemStatus(CmsSystemStatus.active).getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setsystemstatus`,children:c.jsx(n.code,{children:`setSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает активный фильтр `,c.jsx(n.code,{children:`systemStatus`}),` при валидном значении `,c.jsx(n.code,{children:`CmsSystemStatus`}),`, либо сбрасывает его в `,c.jsx(n.code,{children:`undefined`}),` при `,c.jsx(n.code,{children:`undefined`}),` или недопустимом значении.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — целевой фильтр системного статуса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземляр списка для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const activeItems = await list
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Сбрасывает активный фильтр `,c.jsx(n.code,{children:`systemStatus`}),` в `,c.jsx(n.code,{children:`undefined`}),` и вызывает `,c.jsx(n.code,{children:`super.reset()`}),` для очистки поиска, пользовательских условий `,c.jsx(n.code,{children:`WHERE`}),`, сортировки, пагинации и проекции колонок.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(n.h4,{id:`issystemstatus`,children:c.jsx(n.code,{children:`isSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли значение допустимым `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),` или `,c.jsx(n.code,{children:`'deleted'`}),`). Работает как TypeScript type guard.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — проверяемое значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(n.code,{children:`true`}),`, если значение допустимо, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus сужен до CmsSystemStatus
}
`})}),`
`,c.jsx(n.h4,{id:`getsystemstatuscondition`,children:c.jsx(n.code,{children:`getSystemStatusCondition`})}),`
`,c.jsxs(n.p,{children:[`Формирует предикат Drizzle `,c.jsx(n.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` для активного фильтра статуса или возвращает `,c.jsx(n.code,{children:`undefined`}),`, если фильтр не задан.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — SQL-условие равенства или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const statusPredicate = this.getSystemStatusCondition()
`})}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — проекция колонок (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — пагинация (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — композиция SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — композиция SQL `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — текстовый поиск SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — выполнение запросов, обёртывание элементов, формат `,c.jsx(n.code,{children:`toJSONList()`}),` и `,c.jsx(n.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — фильтр по `,c.jsx(n.code,{children:`systemStatus`}),` (`,c.jsx(n.code,{children:`getSystemStatus`}),`, `,c.jsx(n.code,{children:`setSystemStatus`}),`, `,c.jsx(n.code,{children:`reset`}),`), валидация (`,c.jsx(n.code,{children:`isSystemStatus`}),`) и автоматическая композиция `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};