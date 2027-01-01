import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbItemAbstract - Обёртка записи сущности (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbitemabstract`,children:`Класс CmsDbItemAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактная обёртка записи сущности БД`}),`, расширяющая `,c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он управляет локальным снимком записи (`,c.jsx(t.code,{children:`data`}),`), отслеживает несохранённые частичные изменения полей (`,c.jsx(t.code,{children:`changedData`}),`), фильтрует запрещённые колонки и ключи прототипа в `,c.jsx(t.code,{children:`setData()`}),`, предоставляет типобезопасное сужение (`,c.jsx(t.code,{children:`hasId()`}),`) и реализует полный жизненный цикл CRUD (`,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`save`}),`, `,c.jsx(t.code,{children:`delete`}),`, `,c.jsx(t.code,{children:`load`}),`, `,c.jsx(t.code,{children:`reload`}),`, `,c.jsx(t.code,{children:`existsInDatabase`}),`) поверх `,c.jsx(t.code,{children:`CmsDbQuery`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чёткая граница доверия данных`}),` — `,c.jsx(t.code,{children:`constructor(table, data, databaseInstance)`}),` считает исходные `,c.jsx(t.code,{children:`data`}),` доверенным снимком из БД (выполняя неглубокое клонирование без пометки изменений), тогда как `,c.jsx(t.code,{children:`setData()`}),` фильтрует `,c.jsx(t.code,{children:`undefined`}),`, ключи прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) и запрещённые колонки для текущего состояния записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Dirty-трекинг для минимальных `,c.jsx(t.code,{children:`UPDATE`})]}),` — `,c.jsx(t.code,{children:`setData()`}),` накапливает изменённые поля в `,c.jsx(t.code,{children:`changedData`}),`, поэтому `,c.jsx(t.code,{children:`update()`}),` выбрасывает `,c.jsx(t.code,{children:`errorGroup:notFound`}),` при отсутствии корректного ID, пропускает запрос к БД при отсутствии изменений и отправляет через `,c.jsx(t.code,{children:`buildUpdateValues()`}),` только реально изменённые колонки.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Типобезопасное сужение (`,c.jsx(t.code,{children:`TFilled`}),`)`]}),` — `,c.jsx(t.code,{children:`hasId()`}),` сужает тип экземпляра до `,c.jsx(t.code,{children:`{ getId(): number; getData(): TData } & TFilled & this`}),`, позволяя наследникам (`,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`) гарантировать не-`,c.jsx(t.code,{children:`undefined`}),` возвращаемые типы геттеров внутри веток `,c.jsx(t.code,{children:`if (item.hasId())`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Целостность локального состояния`}),` — `,c.jsx(t.code,{children:`data`}),` и `,c.jsx(t.code,{children:`changedData`}),` обновляются или сбрасываются строго после успешного ответа БД; при сбое запроса текущие данные и несохранённые правки сохраняются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная сериализация в JSON`}),` — реализует `,c.jsx(t.code,{children:`toJSON()`}),` (возвращает копию снимка или `,c.jsx(t.code,{children:`undefined`}),`) и `,c.jsx(t.code,{children:`toJSONString()`}),` (всегда возвращает валидную JSON-строку, по умолчанию `,c.jsx(t.code,{children:`'{}'`}),` для пустой записи).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — ошибки операций (`,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`delete`}),`, `,c.jsx(t.code,{children:`notFound`}),`) направляются через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` с `,c.jsx(t.code,{children:`this.errorGroup`}),`, а валидация ID выполняется через `,c.jsx(t.code,{children:`CmsVerification.isPositiveInteger()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected data?: TData`}),` — локальный снимок записи сущности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected changedData?: Partial<TData>`}),` — несохранённые изменения полей, внесённые через `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected relation?: CmsDbRelation`}),` — лениво инициализируемый помощник загрузки и кэширования связей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsdbitemabstract`,children:c.jsx(t.code,{children:`new CmsDbItemAbstract`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует обёртку записи сущности со схемой таблицы, необязательным доверенным снимком записи и необязательным `,c.jsx(t.code,{children:`CmsDbInstance`}),`. Необъектные значения, массивы и пустой `,c.jsx(t.code,{children:`{}`}),` безопасно игнорируются.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — необязательный доверенный частичный или полный снимок записи (например, загруженный из БД).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — экземпляр обёртки записи сущности (вызывается через `,c.jsx(t.code,{children:`super(...)`}),` в наследниках).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbItemAbstract, type CmsDbInstance, type CmsDbIdData } from '@dxtmisha/cms-api'

interface ItemRecord extends CmsDbIdData {
  code: string
  name: string
}

export class CustomItem extends CmsDbItemAbstract<typeof itemsTable, ItemRecord, { getName(): string }> {
  protected readonly errorGroup = 'cms-custom'

  constructor(data?: Partial<ItemRecord>, databaseInstance?: CmsDbInstance) {
    super(itemsTable, data, databaseInstance)
  }

  getName(): string | undefined {
    return this.data?.name
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инспекция-и-локальное-состояние`,children:`Инспекция и локальное состояние`}),`
`,c.jsx(t.h4,{id:`hasid`,children:c.jsx(t.code,{children:`hasId`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, существует ли локальный снимок записи и содержит ли он корректный положительный целочисленный `,c.jsx(t.code,{children:`id`}),`. Работает как TypeScript type guard, сужая `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),` и геттеры наследников из `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this is { getId(): number; getData(): TData } & TFilled & this`}),` — `,c.jsx(t.code,{children:`true`}),`, если у записи есть валидный ID.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const id: number = item.getId()
  const record = item.getData()
}
`})}),`
`,c.jsx(t.h4,{id:`getid`,children:c.jsx(t.code,{children:`getId`})}),`
`,c.jsx(t.p,{children:`Возвращает идентификатор записи из локального снимка.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`number | undefined`}),` — идентификатор записи или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const id = item.getId()
`})}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsx(t.p,{children:`Возвращает неглубокую копию локального снимка записи для защиты внутреннего состояния от внешних мутаций верхнего уровня.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TData | undefined`}),` — неглубокая копия записи сущности или `,c.jsx(t.code,{children:`undefined`}),`, если снимок пуст.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const snapshot = item.getData()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Обновляет локальный снимок, объединяя разрешённые частичные поля (или сохраняя их при пустом снимке), отбрасывая `,c.jsx(t.code,{children:`undefined`}),`, ключи загрязнения прототипа и колонки из `,c.jsx(t.code,{children:`getForbiddenColumns()`}),`. Накапливает внесённые поля в `,c.jsx(t.code,{children:`changedData`}),` для частичного `,c.jsx(t.code,{children:`update()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — необязательные частичные или полные данные записи сущности.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({
  name: 'Updated Name',
  description: null
})
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Сбрасывает локальный снимок записи (`,c.jsx(t.code,{children:`data`}),`), несохранённые изменения (`,c.jsx(t.code,{children:`changedData`}),`) и кэшированные списки связей (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(t.h3,{id:`crud-операции-и-сохранение-в-бд`,children:`CRUD-операции и сохранение в БД`}),`
`,c.jsx(t.h4,{id:`create`,children:c.jsx(t.code,{children:`create`})}),`
`,c.jsxs(t.p,{children:[`Создаёт новую запись в БД из локального снимка. Сначала проверяет отсутствие записи в БД (выбрасывает `,c.jsx(t.code,{children:`this.errorGroup:create`}),`, если запись уже существует), собирает валидированный payload через `,c.jsx(t.code,{children:`buildCreateValues(this.getData())`}),`, проверяет `,c.jsx(t.code,{children:`hasKeys(values)`}),` до обращения к `,c.jsx(t.code,{children:`databaseInstance.get()`}),`, вставляет строку через `,c.jsx(t.code,{children:`CmsDbQuery.insert()`}),`, сохраняет созданный снимок и очищает `,c.jsx(t.code,{children:`changedData`}),`. Выбрасывает `,c.jsx(t.code,{children:`this.errorGroup:create`}),`, если валидированный payload пуст или строка не была создана.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр с созданными данными записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = new CustomItem()
item.setData({ code: 'posts:read', name: 'Read Posts' })
await item.create()
`})}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет в БД несохранённые изменения, записанные через `,c.jsx(t.code,{children:`setData()`}),`. Выбрасывает `,c.jsx(t.code,{children:`this.errorGroup:notFound`}),`, если `,c.jsx(t.code,{children:`!hasId()`}),`, и возвращает `,c.jsx(t.code,{children:`this`}),` без обращения к БД, если `,c.jsx(t.code,{children:`!hasChanges()`}),`. Собирает валидированные поля обновления из `,c.jsx(t.code,{children:`getChangedData()`}),`, проверяет `,c.jsx(t.code,{children:`hasKeys(values)`}),` до обращения к `,c.jsx(t.code,{children:`databaseInstance.get()`}),`, выполняет `,c.jsx(t.code,{children:`CmsDbQuery.update()`}),`, обновляет снимок и очищает `,c.jsx(t.code,{children:`changedData`}),`. Выбрасывает `,c.jsx(t.code,{children:`this.errorGroup:update`}),`, если ни одна строка не обновлена или валидированный payload пуст.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр с обновлёнными данными из БД.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({ name: 'Renamed' })
await item.update()
`})}),`
`,c.jsx(t.h4,{id:`save`,children:c.jsx(t.code,{children:`save`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет текущую запись в БД: вызывает `,c.jsx(t.code,{children:`update()`}),` при наличии валидного ID (`,c.jsx(t.code,{children:`hasId()`}),`), иначе — `,c.jsx(t.code,{children:`create()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.save()
`})}),`
`,c.jsx(t.h4,{id:`delete`,children:c.jsx(t.code,{children:`delete`})}),`
`,c.jsxs(t.p,{children:[`Безвозвратно удаляет запись из БД через `,c.jsx(t.code,{children:`CmsDbQuery.delete()`}),`. Если `,c.jsx(t.code,{children:`!hasId()`}),`, немедленно возвращает `,c.jsx(t.code,{children:`this`}),` без обращения к БД и без сброса локального черновика. Выбрасывает `,c.jsx(t.code,{children:`this.errorGroup:delete`}),`, если строка не была удалена; при успехе вызывает `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр (сброшенный после успешного удаления).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(t.h4,{id:`existsindatabase`,children:c.jsx(t.code,{children:`existsInDatabase`})}),`
`,c.jsxs(t.p,{children:[`Проверяет наличие записи в БД через `,c.jsx(t.code,{children:`CmsDbQuery.has()`}),`. Возвращает `,c.jsx(t.code,{children:`false`}),` без запроса при `,c.jsx(t.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если запись существует в БД, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const exists = await item.existsInDatabase()
`})}),`
`,c.jsx(t.h4,{id:`load`,children:c.jsx(t.code,{children:`load`})}),`
`,c.jsxs(t.p,{children:[`Загружает запись сущности по положительному целочисленному `,c.jsx(t.code,{children:`id`}),` из БД через `,c.jsx(t.code,{children:`CmsDbQuery.findOne()`}),`, заменяя `,c.jsx(t.code,{children:`data`}),`, очищая `,c.jsx(t.code,{children:`changedData`}),` и сбрасывая кэшированные списки связей (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`). При невалидном `,c.jsx(t.code,{children:`id`}),` выбрасывает ошибку `,c.jsx(t.code,{children:`cms-verification:invalidId`}),` без обращения к БД и без изменения локального состояния. При ошибке запроса текущие `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`changedData`}),` и кэш связей сохраняются.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — положительный целочисленный идентификатор записи.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.load(42)
`})}),`
`,c.jsx(t.h4,{id:`reload`,children:c.jsx(t.code,{children:`reload`})}),`
`,c.jsxs(t.p,{children:[`Перезагружает данные текущей записи из БД через `,c.jsx(t.code,{children:`load(this.getId())`}),`, отбрасывая несохранённые локальные изменения. При `,c.jsx(t.code,{children:`!hasId()`}),` вызывает `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.reload()
`})}),`
`,c.jsx(t.h3,{id:`сериализация`,children:`Сериализация`}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Возвращает обычный объект (неглубокую копию) для сериализации в JSON (делегирует в `,c.jsx(t.code,{children:`getData()`}),`). Подклассы могут переопределять этот асинхронный метод для добавления связанных данных.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TData | undefined>`}),` — копия записи сущности или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await item.toJSON()
`})}),`
`,c.jsx(t.h4,{id:`tojsonstring`,children:c.jsx(t.code,{children:`toJSONString`})}),`
`,c.jsxs(t.p,{children:[`Сериализует запись сущности в JSON-строку через `,c.jsx(t.code,{children:`await this.toJSON()`}),`, возвращая `,c.jsx(t.code,{children:`'{}'`}),` для пустого снимка.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — JSON-строка с данными записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const serialized = await item.toJSONString()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsx(t.h4,{id:`haschanges`,children:c.jsx(t.code,{children:`hasChanges`})}),`
`,c.jsxs(t.p,{children:[`Проверяет наличие несохранённых изменений полей в `,c.jsx(t.code,{children:`this.changedData`}),`, внесённых через `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если есть несохранённые изменения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasChanges()) {
  // Есть несохранённые изменения
}
`})}),`
`,c.jsx(t.h4,{id:`hasdata`,children:c.jsx(t.code,{children:`hasData`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, существует ли локальный снимок `,c.jsx(t.code,{children:`this.data`}),` и содержит ли он хотя бы одно собственное перечисляемое свойство. Доступен наследникам как внутренний type guard.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this is { getData(): TData } & TFilled & this`}),` — `,c.jsx(t.code,{children:`true`}),`, если локальный снимок не пуст.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasData()) {
  const snapshot = this.getData()
}
`})}),`
`,c.jsx(t.h4,{id:`getchangeddata`,children:c.jsx(t.code,{children:`getChangedData`})}),`
`,c.jsxs(t.p,{children:[`Возвращает неглубокую копию несохранённых полей из `,c.jsx(t.code,{children:`this.changedData`}),` или `,c.jsx(t.code,{children:`undefined`}),` при отсутствии изменений.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TData> | undefined`}),` — копия изменённых полей или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const diff = this.getChangedData()
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencolumns`,children:c.jsx(t.code,{children:`getForbiddenColumns`})}),`
`,c.jsxs(t.p,{children:[`Возвращает актуальный список запрещённых колонок для текущего состояния записи: `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`, иначе `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — список запрещённых имён колонок.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const forbidden = this.getForbiddenColumns()
`})}),`
`,c.jsx(t.h4,{id:`getrelation`,children:c.jsx(t.code,{children:`getRelation`})}),`
`,c.jsxs(t.p,{children:[`Возвращает лениво инициализируемый помощник `,c.jsx(t.code,{children:`CmsDbRelation`}),`, привязанный к `,c.jsx(t.code,{children:`() => this.getId()`}),`, `,c.jsx(t.code,{children:`this.databaseInstance`}),` и `,c.jsx(t.code,{children:`this.errorGroup`}),`, для загрузки и кэширования связанных сущностей через связующие таблицы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsDbRelation`}),` — лениво инициализируемый экземпляр помощника связей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const relatedItems = await this.getRelation().getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(t.h4,{id:`getwhereid`,children:c.jsx(t.code,{children:`getWhereId`})}),`
`,c.jsxs(t.p,{children:[`Валидирует `,c.jsx(t.code,{children:`id`}),` через `,c.jsx(t.code,{children:`CmsVerification.isPositiveInteger(id)`}),` (выбрасывает `,c.jsx(t.code,{children:`cms-verification:invalidId`}),` при невалидном ID) и формирует параметризованный SQL-предикат `,c.jsx(t.code,{children:`eq(this.getBaseTable().id, id)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number = this.getId() ?? 0`}),` — целевой идентификатор записи; по умолчанию текущий ID элемента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL`}),` — параметризованное SQL-условие равенства Drizzle.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const condition = this.getWhereId()
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsdbiddata`,children:`CmsDbIdData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — базовая структура записи CMS с первичным идентификатором.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-жизненного-цикла-и-dirty-трекинга`,children:`Архитектура жизненного цикла и Dirty-трекинга`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract`}),` чётко разделяет доверенную гидратацию и внешние мутации:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Гидратация (`,c.jsx(t.code,{children:`constructor`}),` / `,c.jsx(t.code,{children:`load`}),`)`]}),`: заполняет `,c.jsx(t.code,{children:`this.data`}),` как чистый снимок (`,c.jsx(t.code,{children:`hasChanges() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Изменение (`,c.jsx(t.code,{children:`setData`}),`)`]}),`: очищает входящие частичные поля (`,c.jsx(t.code,{children:`filterAllowedData`}),`) от `,c.jsx(t.code,{children:`undefined`}),`, ключей прототипа и запрещённых колонок текущей фазы, обновляя `,c.jsx(t.code,{children:`this.data`}),` и дельту `,c.jsx(t.code,{children:`this.changedData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сохранение (`,c.jsx(t.code,{children:`save`}),` / `,c.jsx(t.code,{children:`create`}),` / `,c.jsx(t.code,{children:`update`}),`)`]}),`: выбирает `,c.jsx(t.code,{children:`create()`}),` (полный валидированный снимок) при `,c.jsx(t.code,{children:`!hasId()`}),` или `,c.jsx(t.code,{children:`update()`}),` (минимальная валидированная дельта `,c.jsx(t.code,{children:`changedData`}),`) при `,c.jsx(t.code,{children:`hasId()`}),`, сбрасывая `,c.jsx(t.code,{children:`changedData`}),` только после подтверждения от PostgreSQL.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};