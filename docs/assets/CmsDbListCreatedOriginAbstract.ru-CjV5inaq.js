import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListCreatedOriginAbstract - Фильтрация списка по источнику создания (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdblistcreatedoriginabstract`,children:`Класс CmsDbListCreatedOriginAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет нормализованную фильтрацию по коду источника создания `,c.jsx(n.code,{children:`createdOrigin`}),` для менеджеров списков сущностей CMS.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализованный фильтр источника создания`}),` — нормализует код через `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(createdOrigin, false)`}),` и сбрасывает пустые или некорректные значения в `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от отсутствия колонки`}),` — проверяет наличие `,c.jsx(n.code,{children:`this.getBaseTable().createdOrigin`}),` перед построением SQL-условия равенства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Композиция WHERE и сброс`}),` — переопределяет `,c.jsx(n.code,{children:`getWhereCondition()`}),` через `,c.jsx(n.code,{children:`combineWhereConditions()`}),` для объединения `,c.jsx(n.code,{children:`super.getWhereCondition()`}),` (`,c.jsx(n.code,{children:`WHERE`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`) с `,c.jsx(n.code,{children:`getCreatedOriginCondition()`}),`, а также `,c.jsx(n.code,{children:`reset()`}),` для очистки `,c.jsx(n.code,{children:`createdOrigin`}),` и унаследованного состояния.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`getcreatedorigin`,children:c.jsx(n.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Возвращает активный нормализованный код фильтра `,c.jsx(n.code,{children:`createdOrigin`}),` или `,c.jsx(n.code,{children:`undefined`}),` при отсутствии фильтрации.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — активный код фильтра источника создания или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const origin = list.getCreatedOrigin()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Переопределяет `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract.getWhereCondition()`}),`, объединяя базовые условия, `,c.jsx(n.code,{children:`search`}),` и `,c.jsx(n.code,{children:`systemStatus`}),` с `,c.jsx(n.code,{children:`eq(this.getBaseTable().createdOrigin, this.createdOrigin)`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — объединённый SQL-предикат или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setCreatedOrigin('seed-admin').getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setcreatedorigin`,children:c.jsx(n.code,{children:`setCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает и нормализует код фильтра `,c.jsx(n.code,{children:`createdOrigin`}),` через `,c.jsx(n.code,{children:`CmsVerification.normalizeCode()`}),` или сбрасывает его в `,c.jsx(n.code,{children:`undefined`}),` при пустом или некорректном значении.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — целевой код фильтра источника создания.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const seededItems = await list
  .setCreatedOrigin('seed-admin')
  .setSystemStatus(CmsSystemStatus.active)
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Сбрасывает активный фильтр `,c.jsx(n.code,{children:`createdOrigin`}),` в `,c.jsx(n.code,{children:`undefined`}),` и вызывает `,c.jsx(n.code,{children:`super.reset()`}),` для очистки `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`whereConditions`}),`, `,c.jsx(n.code,{children:`orderBy`}),`, пагинации и проекции колонок.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр списка для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(n.h4,{id:`getcreatedorigincondition`,children:c.jsx(n.code,{children:`getCreatedOriginCondition`})}),`
`,c.jsxs(n.p,{children:[`Формирует предикат Drizzle `,c.jsx(n.code,{children:`eq(...)`}),` для `,c.jsx(n.code,{children:`this.createdOrigin`}),` или возвращает `,c.jsx(n.code,{children:`undefined`}),`, если фильтр не задан либо в таблице нет колонки `,c.jsx(n.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — SQL-условие равенства или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originPredicate = this.getCreatedOriginCondition()
`})}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — композиция `,c.jsx(n.code,{children:`WHERE`}),` и текстовый поиск без учёта регистра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — выполнение запросов, обёртывание элементов и формат `,c.jsx(n.code,{children:`toJSONList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — фильтрация по `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — фильтрация по `,c.jsx(n.code,{children:`createdOrigin`}),` (`,c.jsx(n.code,{children:`getCreatedOrigin`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin`}),`, `,c.jsx(n.code,{children:`reset`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};