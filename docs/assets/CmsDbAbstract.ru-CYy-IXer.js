import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbAbstract - Базовый обработчик БД (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbabstract`,children:`Класс CmsDbAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbAbstract`}),` — это `,c.jsx(t.strong,{children:`фундаментальный абстрактный базовый класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для всех привязанных к таблицам классов работы с БД CMS (`,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),` и производных классов сущностей). Он объединяет привязку схемы таблицы Drizzle PostgreSQL, внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` со значением по умолчанию из `,c.jsx(t.code,{children:`useCmsDb()`}),`, безопасную проверку колонок таблицы и централизованную маршрутизацию ошибок через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типизированная привязка таблицы`}),` — привязывает любую таблицу Drizzle PostgreSQL, удовлетворяющую `,c.jsx(t.code,{children:`CmsIdTable`}),` (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`), в свойстве `,c.jsx(t.code,{children:`protected readonly table`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкое внедрение БД`}),` — принимает пользовательский `,c.jsx(t.code,{children:`CmsDbInstance`}),` для изолированных подключений и тестов или автоматически использует `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасная проверка колонок (`,c.jsx(t.code,{children:`hasColumn`}),` / `,c.jsx(t.code,{children:`getTableColumns`}),`)`]}),` — получает реальные колонки таблицы через `,c.jsx(t.code,{children:`getTableColumns()`}),` и `,c.jsx(t.code,{children:`hasKey()`}),`, безопасно возвращая `,c.jsx(t.code,{children:`false`}),` для служебных методов Drizzle (`,c.jsx(t.code,{children:`enableRLS`}),`, `,c.jsx(t.code,{children:`getSQL`}),`, `,c.jsx(t.code,{children:`$inferSelect`}),`) и ключей `,c.jsx(t.code,{children:`Object.prototype`}),` (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`toString`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Централизованная маршрутизация доменных ошибок (`,c.jsx(t.code,{children:`handleError`}),`)`]}),` — требует объявления абстрактного `,c.jsx(t.code,{children:`errorGroup`}),` в каждом наследнике и перенаправляет исключения через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` без повторной обёртки уже существующих `,c.jsx(t.code,{children:`ErrorCenterError`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly errorGroup: string`}),` — идентификатор группы ошибок ErrorCenter, задаваемый в каждом конкретном наследнике (например, `,c.jsx(t.code,{children:`'cms-permission'`}),`, `,c.jsx(t.code,{children:`'cms-role'`}),`, `,c.jsx(t.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly table: TTable`}),` — привязанная схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly databaseInstance: CmsDbInstance`}),` — внедрённый или общий менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsdbabstract`,children:c.jsx(t.code,{children:`new CmsDbAbstract`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует базовый обработчик БД CMS со схемой таблицы Drizzle и необязательным экземпляром `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL с обязательной колонкой `,c.jsx(t.code,{children:`id`}),` (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — экземпляр базового обработчика БД (вызывается через `,c.jsx(t.code,{children:`super(...)`}),` в классах-наследниках).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbAbstract, type CmsDbInstance, type CmsIdTable } from '@dxtmisha/cms-api'

export class CustomEntityHandler<TTable extends CmsIdTable> extends CmsDbAbstract<TTable> {
  protected readonly errorGroup = 'cms-custom'

  constructor(table: TTable, databaseInstance?: CmsDbInstance) {
    super(table, databaseInstance)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsx(t.h4,{id:`hascolumn`,children:c.jsx(t.code,{children:`hasColumn`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, определена ли в привязанной таблице Drizzle колонка с указанным именем свойства. Использует `,c.jsx(t.code,{children:`hasKey(this.getTableColumns(), name)`}),`, поэтому служебные свойства таблицы и ключи прототипа всегда возвращают `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя свойства колонки в схеме таблицы Drizzle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если колонка существует в привязанной таблице, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasColumn('updatedAt')) {
  // Безопасно добавить updatedAt в payload
}
`})}),`
`,c.jsx(t.h4,{id:`getbasetable`,children:c.jsx(t.code,{children:`getBaseTable`})}),`
`,c.jsxs(t.p,{children:[`Возвращает привязанную таблицу с типом `,c.jsx(t.code,{children:`TTable`}),` для общих и специфичных запросов сущности (`,c.jsx(t.code,{children:`CmsDbQuery.findOne`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.has`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.insert`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.update`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.delete`}),` и др.).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TTable`}),` — ссылка на привязанную схему таблицы CMS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const baseTable = this.getBaseTable()
`})}),`
`,c.jsx(t.h4,{id:`gettablecolumns`,children:c.jsx(t.code,{children:`getTableColumns`})}),`
`,c.jsxs(t.p,{children:[`Возвращает карту определений колонок Drizzle для привязанной таблицы через `,c.jsx(t.code,{children:`getTableColumns(this.getBaseTable())`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TTable['_']['columns']`}),` — карта определений колонок привязанной таблицы.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const columns = this.getTableColumns()
`})}),`
`,c.jsx(t.h4,{id:`handleerror`,children:c.jsx(t.code,{children:`handleError`})}),`
`,c.jsxs(t.p,{children:[`Оборачивает и выбрасывает операционную ошибку через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`, используя `,c.jsx(t.code,{children:`this.errorGroup`}),` наследника и переданный `,c.jsx(t.code,{children:`code`}),`. Существующие экземпляры `,c.jsx(t.code,{children:`ErrorCenterError`}),` пробрасываются без повторной регистрации, а сырые исключения сохраняются в `,c.jsx(t.code,{children:`Error.cause`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — доменный код ошибки внутри группы `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — перехваченное исключение или значение ошибки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`never`}),` — всегда выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`try {
  // выполнение операции с БД
} catch (error) {
  return this.handleError('read', error)
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` находится в корне иерархии классов работы с БД CMS:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы, внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),`, `,c.jsx(t.code,{children:`hasColumn()`}),`, `,c.jsx(t.code,{children:`getBaseTable()`}),` и `,c.jsx(t.code,{children:`handleError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — расширяет `,c.jsx(t.code,{children:`CmsDbAbstract`}),` построителями валидированных данных для создания/обновления и фильтрацией колонок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — расширяет `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),` управлением локальным снимком записи, отслеживанием изменений и CRUD-методами.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};