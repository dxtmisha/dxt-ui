import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbAbstract - Базовый обработчик БД (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbabstract`,children:`Класс CmsDbAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbAbstract`}),` — это `,c.jsx(n.strong,{children:`фундаментальный абстрактный базовый класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для всех привязанных к таблицам классов работы с БД CMS (`,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),` и производных классов сущностей). Он объединяет привязку схемы таблицы Drizzle PostgreSQL, внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` со значением по умолчанию из `,c.jsx(n.code,{children:`useCmsDb()`}),`, безопасную проверку колонок таблицы и централизованную маршрутизацию ошибок через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типизированная привязка таблицы`}),` — привязывает любую таблицу Drizzle PostgreSQL, удовлетворяющую `,c.jsx(n.code,{children:`CmsIdTable`}),` (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`), в свойстве `,c.jsx(n.code,{children:`protected readonly table`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкое внедрение БД`}),` — принимает пользовательский `,c.jsx(n.code,{children:`CmsDbInstance`}),` для изолированных подключений и тестов или автоматически использует `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасная проверка колонок (`,c.jsx(n.code,{children:`hasColumn`}),` / `,c.jsx(n.code,{children:`getTableColumns`}),`)`]}),` — получает реальные колонки таблицы через `,c.jsx(n.code,{children:`getTableColumns()`}),` и `,c.jsx(n.code,{children:`hasKey()`}),`, безопасно возвращая `,c.jsx(n.code,{children:`false`}),` для служебных методов Drizzle (`,c.jsx(n.code,{children:`enableRLS`}),`, `,c.jsx(n.code,{children:`getSQL`}),`, `,c.jsx(n.code,{children:`$inferSelect`}),`) и ключей `,c.jsx(n.code,{children:`Object.prototype`}),` (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`toString`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Централизованная маршрутизация доменных ошибок (`,c.jsx(n.code,{children:`handleError`}),`)`]}),` — требует объявления абстрактного `,c.jsx(n.code,{children:`errorGroup`}),` в каждом наследнике и перенаправляет исключения через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` без повторной обёртки уже существующих `,c.jsx(n.code,{children:`ErrorCenterError`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly errorGroup: string`}),` — идентификатор группы ошибок ErrorCenter, задаваемый в каждом конкретном наследнике (например, `,c.jsx(n.code,{children:`'cms-permission'`}),`, `,c.jsx(n.code,{children:`'cms-role'`}),`, `,c.jsx(n.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly table: TTable`}),` — привязанная схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly databaseInstance: CmsDbInstance`}),` — внедрённый или общий менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsdbabstract`,children:c.jsx(n.code,{children:`new CmsDbAbstract`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует базовый обработчик БД CMS со схемой таблицы Drizzle и необязательным экземпляром `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL с обязательной колонкой `,c.jsx(n.code,{children:`id`}),` (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — экземпляр базового обработчика БД (вызывается через `,c.jsx(n.code,{children:`super(...)`}),` в классах-наследниках).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbAbstract, type CmsDbInstance, type CmsIdTable } from '@dxtmisha/cms-api'

export class CustomEntityHandler<TTable extends CmsIdTable> extends CmsDbAbstract<TTable> {
  protected readonly errorGroup = 'cms-custom'

  constructor(table: TTable, databaseInstance?: CmsDbInstance) {
    super(table, databaseInstance)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsx(n.h4,{id:`hascolumn`,children:c.jsx(n.code,{children:`hasColumn`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, определена ли в привязанной таблице Drizzle колонка с указанным именем свойства. Использует `,c.jsx(n.code,{children:`hasKey(this.getTableColumns(), name)`}),`, поэтому служебные свойства таблицы и ключи прототипа всегда возвращают `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя свойства колонки в схеме таблицы Drizzle.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если колонка существует в привязанной таблице, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasColumn('updatedAt')) {
  // Безопасно добавить updatedAt в payload
}
`})}),`
`,c.jsx(n.h4,{id:`getbasetable`,children:c.jsx(n.code,{children:`getBaseTable`})}),`
`,c.jsxs(n.p,{children:[`Возвращает привязанную таблицу с типом `,c.jsx(n.code,{children:`TTable`}),` для общих и специфичных запросов сущности (`,c.jsx(n.code,{children:`CmsDbQuery.findOne`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.has`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.insert`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.update`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.delete`}),` и др.).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TTable`}),` — ссылка на привязанную схему таблицы CMS.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const baseTable = this.getBaseTable()
`})}),`
`,c.jsx(n.h4,{id:`gettablecolumns`,children:c.jsx(n.code,{children:`getTableColumns`})}),`
`,c.jsxs(n.p,{children:[`Возвращает карту определений колонок Drizzle для привязанной таблицы через `,c.jsx(n.code,{children:`getTableColumns(this.getBaseTable())`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TTable['_']['columns']`}),` — карта определений колонок привязанной таблицы.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const columns = this.getTableColumns()
`})}),`
`,c.jsx(n.h4,{id:`handleerror`,children:c.jsx(n.code,{children:`handleError`})}),`
`,c.jsxs(n.p,{children:[`Оборачивает и выбрасывает операционную ошибку через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`, используя `,c.jsx(n.code,{children:`this.errorGroup`}),` наследника и переданный `,c.jsx(n.code,{children:`code`}),`. Существующие экземпляры `,c.jsx(n.code,{children:`ErrorCenterError`}),` пробрасываются без повторной регистрации, а сырые исключения сохраняются в `,c.jsx(n.code,{children:`Error.cause`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — доменный код ошибки внутри группы `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — перехваченное исключение или значение ошибки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`never`}),` — всегда выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`try {
  // выполнение операции с БД
} catch (error) {
  return this.handleError('read', error)
}
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` находится в корне иерархии классов работы с БД CMS:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы, внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),`, `,c.jsx(n.code,{children:`hasColumn()`}),`, `,c.jsx(n.code,{children:`getBaseTable()`}),` и `,c.jsx(n.code,{children:`handleError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — расширяет `,c.jsx(n.code,{children:`CmsDbAbstract`}),` построителями валидированных данных для создания/обновления и фильтрацией колонок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — расширяет `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),` управлением локальным снимком записи, отслеживанием изменений и CRUD-методами.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};