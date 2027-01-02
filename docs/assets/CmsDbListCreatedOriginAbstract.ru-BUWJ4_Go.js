import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListCreatedOriginAbstract - Фильтрация списка по источнику создания (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdblistcreatedoriginabstract`,children:`Класс CmsDbListCreatedOriginAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет нормализованную фильтрацию по коду источника создания `,c.jsx(t.code,{children:`createdOrigin`}),` для менеджеров списков сущностей CMS.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализованный фильтр источника создания`}),` — нормализует код через `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(createdOrigin, false)`}),` и сбрасывает пустые или некорректные значения в `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от отсутствия колонки`}),` — проверяет наличие `,c.jsx(t.code,{children:`this.getBaseTable().createdOrigin`}),` перед построением SQL-условия равенства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Композиция WHERE и сброс`}),` — переопределяет `,c.jsx(t.code,{children:`getWhereCondition()`}),` через `,c.jsx(t.code,{children:`combineWhereConditions()`}),` для объединения `,c.jsx(t.code,{children:`super.getWhereCondition()`}),` (`,c.jsx(t.code,{children:`WHERE`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`) с `,c.jsx(t.code,{children:`getCreatedOriginCondition()`}),`, а также `,c.jsx(t.code,{children:`reset()`}),` для очистки `,c.jsx(t.code,{children:`createdOrigin`}),` и унаследованного состояния.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`getcreatedorigin`,children:c.jsx(t.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Возвращает активный нормализованный код фильтра `,c.jsx(t.code,{children:`createdOrigin`}),` или `,c.jsx(t.code,{children:`undefined`}),` при отсутствии фильтрации.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — активный код фильтра источника создания или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const origin = list.getCreatedOrigin()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Переопределяет `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract.getWhereCondition()`}),`, объединяя базовые условия, `,c.jsx(t.code,{children:`search`}),` и `,c.jsx(t.code,{children:`systemStatus`}),` с `,c.jsx(t.code,{children:`eq(this.getBaseTable().createdOrigin, this.createdOrigin)`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — объединённый SQL-предикат или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setCreatedOrigin('seed-admin').getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setcreatedorigin`,children:c.jsx(t.code,{children:`setCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает и нормализует код фильтра `,c.jsx(t.code,{children:`createdOrigin`}),` через `,c.jsx(t.code,{children:`CmsVerification.normalizeCode()`}),` или сбрасывает его в `,c.jsx(t.code,{children:`undefined`}),` при пустом или некорректном значении.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — целевой код фильтра источника создания.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const seededItems = await list
  .setCreatedOrigin('seed-admin')
  .setSystemStatus(CmsSystemStatus.active)
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Сбрасывает активный фильтр `,c.jsx(t.code,{children:`createdOrigin`}),` в `,c.jsx(t.code,{children:`undefined`}),` и вызывает `,c.jsx(t.code,{children:`super.reset()`}),` для очистки `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`whereConditions`}),`, `,c.jsx(t.code,{children:`orderBy`}),`, пагинации и проекции колонок.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(t.h4,{id:`getcreatedorigincondition`,children:c.jsx(t.code,{children:`getCreatedOriginCondition`})}),`
`,c.jsxs(t.p,{children:[`Формирует предикат Drizzle `,c.jsx(t.code,{children:`eq(...)`}),` для `,c.jsx(t.code,{children:`this.createdOrigin`}),` или возвращает `,c.jsx(t.code,{children:`undefined`}),`, если фильтр не задан либо в таблице нет колонки `,c.jsx(t.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — SQL-условие равенства или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originPredicate = this.getCreatedOriginCondition()
`})}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — композиция `,c.jsx(t.code,{children:`WHERE`}),` и текстовый поиск без учёта регистра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — выполнение запросов, обёртывание элементов и формат `,c.jsx(t.code,{children:`toJSONList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — фильтрация по `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — фильтрация по `,c.jsx(t.code,{children:`createdOrigin`}),` (`,c.jsx(t.code,{children:`getCreatedOrigin`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin`}),`, `,c.jsx(t.code,{children:`reset`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};