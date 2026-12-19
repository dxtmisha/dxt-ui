import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListAbstract - Менеджер списка сущностей (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdblistabstract`,children:`Класс CmsDbListAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbListAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для выполнения запросов списков к БД (`,c.jsx(n.code,{children:`getList`}),`, `,c.jsx(n.code,{children:`getByIds`}),`, `,c.jsx(n.code,{children:`getTotal`}),`, `,c.jsx(n.code,{children:`hasMore`}),`), оборачивания записей в экземпляры сущностей и сериализации в JSON и API-ответы (`,c.jsx(n.code,{children:`toJSON`}),`, `,c.jsx(n.code,{children:`toJSONList`}),`, `,c.jsx(n.code,{children:`toJSONByIds`}),`, `,c.jsx(n.code,{children:`toJSONString`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds`}),`). Наследует цепочечную настройку колонок (`,c.jsx(n.code,{children:`select`}),`), пагинации (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`), сортировки (`,c.jsx(n.code,{children:`orderBy`}),`), фильтрации SQL `,c.jsx(n.code,{children:`WHERE`}),` (`,c.jsx(n.code,{children:`whereConditions`}),`), текстового поиска (`,c.jsx(n.code,{children:`search`}),`) и полного сброса (`,c.jsx(n.code,{children:`reset`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочечное состояние запроса`}),` — хранит `,c.jsx(n.code,{children:`limit`}),` (через `,c.jsx(n.code,{children:`toLimit`}),`), `,c.jsx(n.code,{children:`offset`}),` (через `,c.jsx(n.code,{children:`toOffset`}),`), `,c.jsx(n.code,{children:`page`}),` (`,c.jsx(n.code,{children:`getPage`}),`/`,c.jsx(n.code,{children:`setPage`}),`), `,c.jsx(n.code,{children:`orderBy`}),` (`,c.jsx(n.code,{children:`SQL[]`}),`), `,c.jsx(n.code,{children:`select`}),` (`,c.jsx(n.code,{children:`SelectedFields`}),`), `,c.jsx(n.code,{children:`whereConditions`}),` (`,c.jsx(n.code,{children:`SQL[]`}),`) и `,c.jsx(n.code,{children:`search`}),` (`,c.jsx(n.code,{children:`ILIKE`}),`) с поддержкой `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Композируемая фильтрация `,c.jsx(n.code,{children:`WHERE`})]}),` — объединяет SQL-предикаты через Drizzle `,c.jsx(n.code,{children:`and(...)`}),`, безопасно отбрасывает `,c.jsx(n.code,{children:`undefined`}),` и позволяет наследникам добавлять доменные фильтры через переопределение `,c.jsx(n.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единые операции чтения`}),` — предоставляет `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),` и `,c.jsx(n.code,{children:`getByIds()`}),` поверх `,c.jsx(n.code,{children:`CmsDbQuery`}),` с `,c.jsx(n.code,{children:`this.getBaseTable()`}),` и `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сериализация в JSON и пагинация`}),` — предоставляет `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),` и `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`, где `,c.jsx(n.code,{children:`toJSONList()`}),` возвращает `,c.jsx(n.code,{children:`{ items, meta }`}),` напрямую и пропускает лишний запрос при пустом результате.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкое оборачивание элементов`}),` — требует реализации `,c.jsx(n.code,{children:`wrapItem(record)`}),` и предоставляет асинхронный хук `,c.jsx(n.code,{children:`wrapItems(rows)`}),` для пакетной подгрузки связей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`методы-выборки-и-подсчёта`,children:`Методы выборки и подсчёта`}),`
`,c.jsx(n.h4,{id:`hasmore`,children:c.jsx(n.code,{children:`hasMore`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, существует ли хотя бы одна подходящая запись за пределами текущей страницы (`,c.jsx(n.code,{children:`offset + limit`}),`). Запрашивает только колонку `,c.jsx(n.code,{children:`id`}),` с `,c.jsx(n.code,{children:`limit: 1`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если есть ещё подходящие записи, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const hasNextPage = await list.setLimit(20).setOffset(0).hasMore()
`})}),`
`,c.jsx(n.h4,{id:`getbyids`,children:c.jsx(n.code,{children:`getByIds`})}),`
`,c.jsxs(n.p,{children:[`Находит список записей в обёртках экземпляров сущности по массиву идентификаторов. Очищает и дедуплицирует ID через `,c.jsx(n.code,{children:`toIds()`}),`, возвращая `,c.jsx(n.code,{children:`[]`}),` без запроса к БД при отсутствии валидных ID, и учитывает активную проекцию `,c.jsx(n.code,{children:`select`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ids?: readonly number[]`}),` — необязательный список идентификаторов записей.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — список найденных экземпляров обёртки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = await list.getByIds([1, 2, 3])
`})}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Запрашивает постраничный отфильтрованный список строк с учётом активных `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),` и `,c.jsx(n.code,{children:`getWhereCondition()`}),` и оборачивает строки через `,c.jsx(n.code,{children:`wrapItems()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — список экземпляров обёртки записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = await list.setLimit(25).setOffset(0).getList()
`})}),`
`,c.jsx(n.h4,{id:`gettotal`,children:c.jsx(n.code,{children:`getTotal`})}),`
`,c.jsxs(n.p,{children:[`Подсчитывает общее количество записей, соответствующих текущему `,c.jsx(n.code,{children:`getWhereCondition()`}),`, через `,c.jsx(n.code,{children:`CmsDbQuery.count()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — общее количество подходящих записей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const total = await list.getTotal()
`})}),`
`,c.jsx(n.h3,{id:`геттеры-и-сеттеры-состояния`,children:`Геттеры и сеттеры состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(): number`}),` — возвращает текущий ограниченный лимит выборки (по умолчанию `,c.jsx(n.code,{children:`20`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOffset(): number`}),` — возвращает текущее неотрицательное смещение выборки (по умолчанию `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPage(): number`}),` — возвращает текущий номер страницы (начиная с `,c.jsx(n.code,{children:`1`}),`), вычисленный из `,c.jsx(n.code,{children:`offset`}),` и `,c.jsx(n.code,{children:`limit`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — возвращает копию списка активных выражений `,c.jsx(n.code,{children:`ORDER BY`}),` или `,c.jsx(n.code,{children:`undefined`}),` при сортировке по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSearch(): string | undefined`}),` — возвращает активную очищенную строку поиска или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSelect(): SelectedFields | undefined`}),` — возвращает карту выбираемых колонок или `,c.jsx(n.code,{children:`undefined`}),` при выборке всех колонок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWhereCondition(): SQL | undefined`}),` — объединяет активные `,c.jsx(n.code,{children:`whereConditions`}),` и `,c.jsx(n.code,{children:`search`}),` через `,c.jsx(n.code,{children:`and(...)`}),` или возвращает `,c.jsx(n.code,{children:`undefined`}),`, если условий нет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLimit(limit?: number): this`}),` — задаёт и ограничивает лимит через `,c.jsx(n.code,{children:`toLimit()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOffset(offset?: number): this`}),` — задаёт и нормализует смещение через `,c.jsx(n.code,{children:`toOffset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPage(page?: number, limit?: number): this`}),` — задаёт пагинацию по номеру страницы с `,c.jsx(n.code,{children:`1`}),` и опциональному `,c.jsx(n.code,{children:`limit`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nextPage(step?: number): this`}),` — переключает пагинацию вперёд на `,c.jsx(n.code,{children:`step`}),` страниц (по умолчанию `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prevPage(step?: number): this`}),` — переключает пагинацию назад на `,c.jsx(n.code,{children:`step`}),` страниц (по умолчанию `,c.jsx(n.code,{children:`1`}),`), не ниже `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — заменяет активные выражения `,c.jsx(n.code,{children:`ORDER BY`}),` (отбрасывая `,c.jsx(n.code,{children:`undefined`}),`) или очищает их при `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSearch(search?: string): this`}),` — устанавливает или сбрасывает строку поиска `,c.jsx(n.code,{children:`ILIKE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelect(select?: SelectedFields): this`}),` — задаёт или сбрасывает карту выбираемых колонок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWhereCondition(whereCondition?: SQL | readonly (SQL | undefined)[]): this`}),` — заменяет активные условия `,c.jsx(n.code,{children:`WHERE`}),` (отбрасывая `,c.jsx(n.code,{children:`undefined`}),`) или очищает их при `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — добавляет заданное SQL-выражение сортировки `,c.jsx(n.code,{children:`ORDER BY`}),` к активной сортировке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWhereCondition(whereCondition?: SQL): this`}),` — добавляет заданный SQL-предикат к активным условиям `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — сбрасывает все параметры запроса (проекцию, пагинацию, сортировку, фильтры и поиск) в значения по умолчанию.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`методы-сериализации`,children:`Методы сериализации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): Promise<CmsDbItemJson<TItem>[]>`}),` — возвращает массив копий записей для элементов, полученных через `,c.jsx(n.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONList(): Promise<CmsApiListResponse<CmsDbItemJson<TItem>>>`}),` — возвращает объект `,c.jsx(n.code,{children:`{ items, meta }`}),`, пропуская `,c.jsx(n.code,{children:`toJSON()`}),` при `,c.jsx(n.code,{children:`total === 0`}),` или `,c.jsx(n.code,{children:`offset >= total`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONByIds(ids?: readonly number[]): Promise<CmsDbItemJson<TItem>[]>`}),` — возвращает массив копий записей для элементов, полученных через `,c.jsx(n.code,{children:`getByIds(ids)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONString(): Promise<string>`}),` — возвращает JSON-строку со списком записей из `,c.jsx(n.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONStringByIds(ids?: readonly number[]): Promise<string>`}),` — возвращает JSON-строку со списком записей из `,c.jsx(n.code,{children:`toJSONByIds(ids)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-хуки-расширения`,children:`Защищённые хуки расширения`}),`
`,c.jsx(n.h4,{id:`tolistjson`,children:c.jsx(n.code,{children:`toListJSON`})}),`
`,c.jsxs(n.p,{children:[`Асинхронно преобразует список обёрнутых экземпляров `,c.jsx(n.code,{children:`TItem`}),` в массив копий записей `,c.jsx(n.code,{children:`CmsDbItemJson<TItem>[]`}),` через `,c.jsx(n.code,{children:`Promise.all(list.map(item => item.toJSON()))`}),`, пропуская элементы, у которых `,c.jsx(n.code,{children:`toJSON()`}),` возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: readonly TItem[]`}),` — список экземпляров обёртки сущности.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsDbItemJson<TItem>[]>`}),` — список копий записей сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected async toJSONByCustomQuery(): Promise<CmsDbItemJson<TItem>[]> {
  return this.toListJSON(await this.getList())
}
`})}),`
`,c.jsx(n.h4,{id:`wrapitem`,children:c.jsx(n.code,{children:`wrapItem`})}),`
`,c.jsxs(n.p,{children:[`Абстрактный фабричный метод для оборачивания одной записи сущности в экземпляр `,c.jsx(n.code,{children:`TItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`record: TData`}),` — запись сущности из базы данных.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TItem`}),` — экземпляр обёртки сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected wrapItem(record: CmsCreatedOrigin): CmsCreatedOriginItem {
  return new CmsCreatedOriginItem(record, this.databaseInstance)
}
`})}),`
`,c.jsx(n.h4,{id:`wrapitems`,children:c.jsx(n.code,{children:`wrapItems`})}),`
`,c.jsx(n.p,{children:`Преобразует выбранные строки БД в экземпляры обёртки. Подклассы со связанными таблицами могут переопределить этот асинхронный метод для пакетной загрузки связей.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rows: readonly TListRow[]`}),` — выбранные строки таблицы.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — список экземпляров обёртки сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override async wrapItems(rows: readonly TListRow[]): Promise<TItem[]> {
  return rows.map(row => this.wrapItem(row as unknown as TData))
}
`})}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — проекция колонок (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — пагинация (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — сортировка SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — композируемая фильтрация SQL `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — текстовый поиск SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds()`}),`, оборачивание записей и сериализация (`,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — расширяет `,c.jsx(n.code,{children:`CmsDbListAbstract`}),` фильтрацией по `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — расширяет `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),` фильтрацией по `,c.jsx(n.code,{children:`createdOrigin`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};