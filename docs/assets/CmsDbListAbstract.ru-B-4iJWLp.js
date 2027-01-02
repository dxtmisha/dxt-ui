import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListAbstract - Менеджер списка сущностей (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdblistabstract`,children:`Класс CmsDbListAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbListAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для выполнения запросов списков к БД (`,c.jsx(t.code,{children:`getList`}),`, `,c.jsx(t.code,{children:`getByIds`}),`, `,c.jsx(t.code,{children:`getTotal`}),`, `,c.jsx(t.code,{children:`hasMore`}),`), оборачивания записей в экземпляры сущностей и сериализации в JSON и API-ответы (`,c.jsx(t.code,{children:`toJSON`}),`, `,c.jsx(t.code,{children:`toJSONList`}),`, `,c.jsx(t.code,{children:`toJSONByIds`}),`, `,c.jsx(t.code,{children:`toJSONString`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds`}),`). Наследует цепочечную настройку колонок (`,c.jsx(t.code,{children:`select`}),`), пагинации (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`), сортировки (`,c.jsx(t.code,{children:`orderBy`}),`), фильтрации SQL `,c.jsx(t.code,{children:`WHERE`}),` (`,c.jsx(t.code,{children:`whereConditions`}),`), текстового поиска (`,c.jsx(t.code,{children:`search`}),`) и полного сброса (`,c.jsx(t.code,{children:`reset`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочечное состояние запроса`}),` — хранит `,c.jsx(t.code,{children:`limit`}),` (через `,c.jsx(t.code,{children:`toLimit`}),`), `,c.jsx(t.code,{children:`offset`}),` (через `,c.jsx(t.code,{children:`toOffset`}),`), `,c.jsx(t.code,{children:`page`}),` (`,c.jsx(t.code,{children:`getPage`}),`/`,c.jsx(t.code,{children:`setPage`}),`), `,c.jsx(t.code,{children:`orderBy`}),` (`,c.jsx(t.code,{children:`SQL[]`}),`), `,c.jsx(t.code,{children:`select`}),` (`,c.jsx(t.code,{children:`SelectedFields`}),`), `,c.jsx(t.code,{children:`whereConditions`}),` (`,c.jsx(t.code,{children:`SQL[]`}),`) и `,c.jsx(t.code,{children:`search`}),` (`,c.jsx(t.code,{children:`ILIKE`}),`) с поддержкой `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Композируемая фильтрация `,c.jsx(t.code,{children:`WHERE`})]}),` — объединяет SQL-предикаты через Drizzle `,c.jsx(t.code,{children:`and(...)`}),`, безопасно отбрасывает `,c.jsx(t.code,{children:`undefined`}),` и позволяет наследникам добавлять доменные фильтры через переопределение `,c.jsx(t.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единые операции чтения`}),` — предоставляет `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),` и `,c.jsx(t.code,{children:`getByIds()`}),` поверх `,c.jsx(t.code,{children:`CmsDbQuery`}),` с `,c.jsx(t.code,{children:`this.getBaseTable()`}),` и `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сериализация в JSON и пагинация`}),` — предоставляет `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),` и `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`, где `,c.jsx(t.code,{children:`toJSONList()`}),` возвращает `,c.jsx(t.code,{children:`{ items, meta }`}),` напрямую и пропускает лишний запрос при пустом результате.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкое оборачивание элементов`}),` — требует реализации `,c.jsx(t.code,{children:`wrapItem(record)`}),` и предоставляет асинхронный хук `,c.jsx(t.code,{children:`wrapItems(rows)`}),` для пакетной подгрузки связей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`методы-выборки-и-подсчёта`,children:`Методы выборки и подсчёта`}),`
`,c.jsx(t.h4,{id:`hasmore`,children:c.jsx(t.code,{children:`hasMore`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, существует ли хотя бы одна подходящая запись за пределами текущей страницы (`,c.jsx(t.code,{children:`offset + limit`}),`). Запрашивает только колонку `,c.jsx(t.code,{children:`id`}),` с `,c.jsx(t.code,{children:`limit: 1`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если есть ещё подходящие записи, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const hasNextPage = await list.setLimit(20).setOffset(0).hasMore()
`})}),`
`,c.jsx(t.h4,{id:`getbyids`,children:c.jsx(t.code,{children:`getByIds`})}),`
`,c.jsxs(t.p,{children:[`Находит список записей в обёртках экземпляров сущности по массиву идентификаторов. Очищает и дедуплицирует ID через `,c.jsx(t.code,{children:`toIds()`}),`, возвращая `,c.jsx(t.code,{children:`[]`}),` без запроса к БД при отсутствии валидных ID, и учитывает активную проекцию `,c.jsx(t.code,{children:`select`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ids?: readonly number[]`}),` — необязательный список идентификаторов записей.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TItem[]>`}),` — список найденных экземпляров обёртки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = await list.getByIds([1, 2, 3])
`})}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Запрашивает постраничный отфильтрованный список строк с учётом активных `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),` и `,c.jsx(t.code,{children:`getWhereCondition()`}),` и оборачивает строки через `,c.jsx(t.code,{children:`wrapItems()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TItem[]>`}),` — список экземпляров обёртки записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = await list.setLimit(25).setOffset(0).getList()
`})}),`
`,c.jsx(t.h4,{id:`gettotal`,children:c.jsx(t.code,{children:`getTotal`})}),`
`,c.jsxs(t.p,{children:[`Подсчитывает общее количество записей, соответствующих текущему `,c.jsx(t.code,{children:`getWhereCondition()`}),`, через `,c.jsx(t.code,{children:`CmsDbQuery.count()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — общее количество подходящих записей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const total = await list.getTotal()
`})}),`
`,c.jsx(t.h3,{id:`геттеры-и-сеттеры-состояния`,children:`Геттеры и сеттеры состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(): number`}),` — возвращает текущий ограниченный лимит выборки (по умолчанию `,c.jsx(t.code,{children:`20`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOffset(): number`}),` — возвращает текущее неотрицательное смещение выборки (по умолчанию `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPage(): number`}),` — возвращает текущий номер страницы (начиная с `,c.jsx(t.code,{children:`1`}),`), вычисленный из `,c.jsx(t.code,{children:`offset`}),` и `,c.jsx(t.code,{children:`limit`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — возвращает копию списка активных выражений `,c.jsx(t.code,{children:`ORDER BY`}),` или `,c.jsx(t.code,{children:`undefined`}),` при сортировке по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSearch(): string | undefined`}),` — возвращает активную очищенную строку поиска или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSelect(): SelectedFields | undefined`}),` — возвращает карту выбираемых колонок или `,c.jsx(t.code,{children:`undefined`}),` при выборке всех колонок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWhereCondition(): SQL | undefined`}),` — объединяет активные `,c.jsx(t.code,{children:`whereConditions`}),` и `,c.jsx(t.code,{children:`search`}),` через `,c.jsx(t.code,{children:`and(...)`}),` или возвращает `,c.jsx(t.code,{children:`undefined`}),`, если условий нет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLimit(limit?: number): this`}),` — задаёт и ограничивает лимит через `,c.jsx(t.code,{children:`toLimit()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOffset(offset?: number): this`}),` — задаёт и нормализует смещение через `,c.jsx(t.code,{children:`toOffset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPage(page?: number, limit?: number): this`}),` — задаёт пагинацию по номеру страницы с `,c.jsx(t.code,{children:`1`}),` и опциональному `,c.jsx(t.code,{children:`limit`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nextPage(step?: number): this`}),` — переключает пагинацию вперёд на `,c.jsx(t.code,{children:`step`}),` страниц (по умолчанию `,c.jsx(t.code,{children:`1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prevPage(step?: number): this`}),` — переключает пагинацию назад на `,c.jsx(t.code,{children:`step`}),` страниц (по умолчанию `,c.jsx(t.code,{children:`1`}),`), не ниже `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — заменяет активные выражения `,c.jsx(t.code,{children:`ORDER BY`}),` (отбрасывая `,c.jsx(t.code,{children:`undefined`}),`) или очищает их при `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSearch(search?: string): this`}),` — устанавливает или сбрасывает строку поиска `,c.jsx(t.code,{children:`ILIKE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelect(select?: SelectedFields): this`}),` — задаёт или сбрасывает карту выбираемых колонок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWhereCondition(whereCondition?: SQL | readonly (SQL | undefined)[]): this`}),` — заменяет активные условия `,c.jsx(t.code,{children:`WHERE`}),` (отбрасывая `,c.jsx(t.code,{children:`undefined`}),`) или очищает их при `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — добавляет заданное SQL-выражение сортировки `,c.jsx(t.code,{children:`ORDER BY`}),` к активной сортировке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWhereCondition(whereCondition?: SQL): this`}),` — добавляет заданный SQL-предикат к активным условиям `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — сбрасывает все параметры запроса (проекцию, пагинацию, сортировку, фильтры и поиск) в значения по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`методы-сериализации`,children:`Методы сериализации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): Promise<CmsDbItemJson<TItem>[]>`}),` — возвращает массив копий записей для элементов, полученных через `,c.jsx(t.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONList(): Promise<CmsApiListResponse<CmsDbItemJson<TItem>>>`}),` — возвращает объект `,c.jsx(t.code,{children:`{ items, meta }`}),`, пропуская `,c.jsx(t.code,{children:`toJSON()`}),` при `,c.jsx(t.code,{children:`total === 0`}),` или `,c.jsx(t.code,{children:`offset >= total`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONByIds(ids?: readonly number[]): Promise<CmsDbItemJson<TItem>[]>`}),` — возвращает массив копий записей для элементов, полученных через `,c.jsx(t.code,{children:`getByIds(ids)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONString(): Promise<string>`}),` — возвращает JSON-строку со списком записей из `,c.jsx(t.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONStringByIds(ids?: readonly number[]): Promise<string>`}),` — возвращает JSON-строку со списком записей из `,c.jsx(t.code,{children:`toJSONByIds(ids)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-хуки-расширения`,children:`Защищённые хуки расширения`}),`
`,c.jsx(t.h4,{id:`tolistjson`,children:c.jsx(t.code,{children:`toListJSON`})}),`
`,c.jsxs(t.p,{children:[`Асинхронно преобразует список обёрнутых экземпляров `,c.jsx(t.code,{children:`TItem`}),` в массив копий записей `,c.jsx(t.code,{children:`CmsDbItemJson<TItem>[]`}),` через `,c.jsx(t.code,{children:`Promise.all(list.map(item => item.toJSON()))`}),`, пропуская элементы, у которых `,c.jsx(t.code,{children:`toJSON()`}),` возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: readonly TItem[]`}),` — список экземпляров обёртки сущности.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsDbItemJson<TItem>[]>`}),` — список копий записей сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected async toJSONByCustomQuery(): Promise<CmsDbItemJson<TItem>[]> {
  return this.toListJSON(await this.getList())
}
`})}),`
`,c.jsx(t.h4,{id:`wrapitem`,children:c.jsx(t.code,{children:`wrapItem`})}),`
`,c.jsxs(t.p,{children:[`Абстрактный фабричный метод для оборачивания одной записи сущности в экземпляр `,c.jsx(t.code,{children:`TItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`record: TData`}),` — запись сущности из базы данных.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TItem`}),` — экземпляр обёртки сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected wrapItem(record: CmsCreatedOrigin): CmsCreatedOriginItem {
  return new CmsCreatedOriginItem(record, this.databaseInstance)
}
`})}),`
`,c.jsx(t.h4,{id:`wrapitems`,children:c.jsx(t.code,{children:`wrapItems`})}),`
`,c.jsx(t.p,{children:`Преобразует выбранные строки БД в экземпляры обёртки. Подклассы со связанными таблицами могут переопределить этот асинхронный метод для пакетной загрузки связей.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rows: readonly TListRow[]`}),` — выбранные строки таблицы.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TItem[]>`}),` — список экземпляров обёртки сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override async wrapItems(rows: readonly TListRow[]): Promise<TItem[]> {
  return rows.map(row => this.wrapItem(row as unknown as TData))
}
`})}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — проекция колонок (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — пагинация (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — сортировка SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — композируемая фильтрация SQL `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — текстовый поиск SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds()`}),`, оборачивание записей и сериализация (`,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — расширяет `,c.jsx(t.code,{children:`CmsDbListAbstract`}),` фильтрацией по `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — расширяет `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),` фильтрацией по `,c.jsx(t.code,{children:`createdOrigin`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};