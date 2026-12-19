import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbItemAbstract - Обёртка записи сущности (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbitemabstract`,children:`Класс CmsDbItemAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактная обёртка записи сущности БД`}),`, расширяющая `,c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он управляет локальным снимком записи (`,c.jsx(n.code,{children:`data`}),`), отслеживает несохранённые частичные изменения полей (`,c.jsx(n.code,{children:`changedData`}),`), фильтрует запрещённые колонки и ключи прототипа в `,c.jsx(n.code,{children:`setData()`}),`, предоставляет типобезопасное сужение (`,c.jsx(n.code,{children:`hasId()`}),`) и реализует полный жизненный цикл CRUD (`,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`save`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`load`}),`, `,c.jsx(n.code,{children:`reload`}),`, `,c.jsx(n.code,{children:`existsInDatabase`}),`) поверх `,c.jsx(n.code,{children:`CmsDbQuery`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чёткая граница доверия данных`}),` — `,c.jsx(n.code,{children:`constructor(table, data, databaseInstance)`}),` считает исходные `,c.jsx(n.code,{children:`data`}),` доверенным снимком из БД (выполняя неглубокое клонирование без пометки изменений), тогда как `,c.jsx(n.code,{children:`setData()`}),` фильтрует `,c.jsx(n.code,{children:`undefined`}),`, ключи прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) и запрещённые колонки для текущего состояния записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Dirty-трекинг для минимальных `,c.jsx(n.code,{children:`UPDATE`})]}),` — `,c.jsx(n.code,{children:`setData()`}),` накапливает изменённые поля в `,c.jsx(n.code,{children:`changedData`}),`, поэтому `,c.jsx(n.code,{children:`update()`}),` выбрасывает `,c.jsx(n.code,{children:`errorGroup:notFound`}),` при отсутствии корректного ID, пропускает запрос к БД при отсутствии изменений и отправляет через `,c.jsx(n.code,{children:`buildUpdateValues()`}),` только реально изменённые колонки.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Типобезопасное сужение (`,c.jsx(n.code,{children:`TFilled`}),`)`]}),` — `,c.jsx(n.code,{children:`hasId()`}),` сужает тип экземпляра до `,c.jsx(n.code,{children:`{ getId(): number; getData(): TData } & TFilled & this`}),`, позволяя наследникам (`,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`) гарантировать не-`,c.jsx(n.code,{children:`undefined`}),` возвращаемые типы геттеров внутри веток `,c.jsx(n.code,{children:`if (item.hasId())`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Целостность локального состояния`}),` — `,c.jsx(n.code,{children:`data`}),` и `,c.jsx(n.code,{children:`changedData`}),` обновляются или сбрасываются строго после успешного ответа БД; при сбое запроса текущие данные и несохранённые правки сохраняются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная сериализация в JSON`}),` — реализует `,c.jsx(n.code,{children:`toJSON()`}),` (возвращает копию снимка или `,c.jsx(n.code,{children:`undefined`}),`) и `,c.jsx(n.code,{children:`toJSONString()`}),` (всегда возвращает валидную JSON-строку, по умолчанию `,c.jsx(n.code,{children:`'{}'`}),` для пустой записи).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — ошибки операций (`,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`notFound`}),`) направляются через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` с `,c.jsx(n.code,{children:`this.errorGroup`}),`, а валидация ID выполняется через `,c.jsx(n.code,{children:`CmsVerification.isPositiveInteger()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected data?: TData`}),` — локальный снимок записи сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected changedData?: Partial<TData>`}),` — несохранённые изменения полей, внесённые через `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected relation?: CmsDbRelation`}),` — лениво инициализируемый помощник загрузки и кэширования связей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsdbitemabstract`,children:c.jsx(n.code,{children:`new CmsDbItemAbstract`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует обёртку записи сущности со схемой таблицы, необязательным доверенным снимком записи и необязательным `,c.jsx(n.code,{children:`CmsDbInstance`}),`. Необъектные значения, массивы и пустой `,c.jsx(n.code,{children:`{}`}),` безопасно игнорируются.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — необязательный доверенный частичный или полный снимок записи (например, загруженный из БД).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — экземпляр обёртки записи сущности (вызывается через `,c.jsx(n.code,{children:`super(...)`}),` в наследниках).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbItemAbstract, type CmsDbInstance, type CmsDbIdData } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инспекция-и-локальное-состояние`,children:`Инспекция и локальное состояние`}),`
`,c.jsx(n.h4,{id:`hasid`,children:c.jsx(n.code,{children:`hasId`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, существует ли локальный снимок записи и содержит ли он корректный положительный целочисленный `,c.jsx(n.code,{children:`id`}),`. Работает как TypeScript type guard, сужая `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),` и геттеры наследников из `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this is { getId(): number; getData(): TData } & TFilled & this`}),` — `,c.jsx(n.code,{children:`true`}),`, если у записи есть валидный ID.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const id: number = item.getId()
  const record = item.getData()
}
`})}),`
`,c.jsx(n.h4,{id:`getid`,children:c.jsx(n.code,{children:`getId`})}),`
`,c.jsx(n.p,{children:`Возвращает идентификатор записи из локального снимка.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — идентификатор записи или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const id = item.getId()
`})}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsx(n.p,{children:`Возвращает неглубокую копию локального снимка записи для защиты внутреннего состояния от внешних мутаций верхнего уровня.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TData | undefined`}),` — неглубокая копия записи сущности или `,c.jsx(n.code,{children:`undefined`}),`, если снимок пуст.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const snapshot = item.getData()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Обновляет локальный снимок, объединяя разрешённые частичные поля (или сохраняя их при пустом снимке), отбрасывая `,c.jsx(n.code,{children:`undefined`}),`, ключи загрязнения прототипа и колонки из `,c.jsx(n.code,{children:`getForbiddenColumns()`}),`. Накапливает внесённые поля в `,c.jsx(n.code,{children:`changedData`}),` для частичного `,c.jsx(n.code,{children:`update()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — необязательные частичные или полные данные записи сущности.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({
  name: 'Updated Name',
  description: null
})
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Сбрасывает локальный снимок записи (`,c.jsx(n.code,{children:`data`}),`), несохранённые изменения (`,c.jsx(n.code,{children:`changedData`}),`) и кэшированные списки связей (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(n.h3,{id:`crud-операции-и-сохранение-в-бд`,children:`CRUD-операции и сохранение в БД`}),`
`,c.jsx(n.h4,{id:`create`,children:c.jsx(n.code,{children:`create`})}),`
`,c.jsxs(n.p,{children:[`Создаёт новую запись в БД из локального снимка. Сначала проверяет отсутствие записи в БД (выбрасывает `,c.jsx(n.code,{children:`this.errorGroup:create`}),`, если запись уже существует), собирает валидированный payload через `,c.jsx(n.code,{children:`buildCreateValues(this.getData())`}),`, проверяет `,c.jsx(n.code,{children:`hasKeys(values)`}),` до обращения к `,c.jsx(n.code,{children:`databaseInstance.get()`}),`, вставляет строку через `,c.jsx(n.code,{children:`CmsDbQuery.insert()`}),`, сохраняет созданный снимок и очищает `,c.jsx(n.code,{children:`changedData`}),`. Выбрасывает `,c.jsx(n.code,{children:`this.errorGroup:create`}),`, если валидированный payload пуст или строка не была создана.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр с созданными данными записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = new CustomItem()
item.setData({ code: 'posts:read', name: 'Read Posts' })
await item.create()
`})}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет в БД несохранённые изменения, записанные через `,c.jsx(n.code,{children:`setData()`}),`. Выбрасывает `,c.jsx(n.code,{children:`this.errorGroup:notFound`}),`, если `,c.jsx(n.code,{children:`!hasId()`}),`, и возвращает `,c.jsx(n.code,{children:`this`}),` без обращения к БД, если `,c.jsx(n.code,{children:`!hasChanges()`}),`. Собирает валидированные поля обновления из `,c.jsx(n.code,{children:`getChangedData()`}),`, проверяет `,c.jsx(n.code,{children:`hasKeys(values)`}),` до обращения к `,c.jsx(n.code,{children:`databaseInstance.get()`}),`, выполняет `,c.jsx(n.code,{children:`CmsDbQuery.update()`}),`, обновляет снимок и очищает `,c.jsx(n.code,{children:`changedData`}),`. Выбрасывает `,c.jsx(n.code,{children:`this.errorGroup:update`}),`, если ни одна строка не обновлена или валидированный payload пуст.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр с обновлёнными данными из БД.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({ name: 'Renamed' })
await item.update()
`})}),`
`,c.jsx(n.h4,{id:`save`,children:c.jsx(n.code,{children:`save`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет текущую запись в БД: вызывает `,c.jsx(n.code,{children:`update()`}),` при наличии валидного ID (`,c.jsx(n.code,{children:`hasId()`}),`), иначе — `,c.jsx(n.code,{children:`create()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.save()
`})}),`
`,c.jsx(n.h4,{id:`delete`,children:c.jsx(n.code,{children:`delete`})}),`
`,c.jsxs(n.p,{children:[`Безвозвратно удаляет запись из БД через `,c.jsx(n.code,{children:`CmsDbQuery.delete()`}),`. Если `,c.jsx(n.code,{children:`!hasId()`}),`, немедленно возвращает `,c.jsx(n.code,{children:`this`}),` без обращения к БД и без сброса локального черновика. Выбрасывает `,c.jsx(n.code,{children:`this.errorGroup:delete`}),`, если строка не была удалена; при успехе вызывает `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр (сброшенный после успешного удаления).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(n.h4,{id:`existsindatabase`,children:c.jsx(n.code,{children:`existsInDatabase`})}),`
`,c.jsxs(n.p,{children:[`Проверяет наличие записи в БД через `,c.jsx(n.code,{children:`CmsDbQuery.has()`}),`. Возвращает `,c.jsx(n.code,{children:`false`}),` без запроса при `,c.jsx(n.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если запись существует в БД, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const exists = await item.existsInDatabase()
`})}),`
`,c.jsx(n.h4,{id:`load`,children:c.jsx(n.code,{children:`load`})}),`
`,c.jsxs(n.p,{children:[`Загружает запись сущности по положительному целочисленному `,c.jsx(n.code,{children:`id`}),` из БД через `,c.jsx(n.code,{children:`CmsDbQuery.findOne()`}),`, заменяя `,c.jsx(n.code,{children:`data`}),`, очищая `,c.jsx(n.code,{children:`changedData`}),` и сбрасывая кэшированные списки связей (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`). При невалидном `,c.jsx(n.code,{children:`id`}),` выбрасывает ошибку `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` без обращения к БД и без изменения локального состояния. При ошибке запроса текущие `,c.jsx(n.code,{children:`data`}),`, `,c.jsx(n.code,{children:`changedData`}),` и кэш связей сохраняются.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — положительный целочисленный идентификатор записи.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.load(42)
`})}),`
`,c.jsx(n.h4,{id:`reload`,children:c.jsx(n.code,{children:`reload`})}),`
`,c.jsxs(n.p,{children:[`Перезагружает данные текущей записи из БД через `,c.jsx(n.code,{children:`load(this.getId())`}),`, отбрасывая несохранённые локальные изменения. При `,c.jsx(n.code,{children:`!hasId()`}),` вызывает `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.reload()
`})}),`
`,c.jsx(n.h3,{id:`сериализация`,children:`Сериализация`}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Возвращает обычный объект (неглубокую копию) для сериализации в JSON (делегирует в `,c.jsx(n.code,{children:`getData()`}),`). Подклассы могут переопределять этот асинхронный метод для добавления связанных данных.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TData | undefined>`}),` — копия записи сущности или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await item.toJSON()
`})}),`
`,c.jsx(n.h4,{id:`tojsonstring`,children:c.jsx(n.code,{children:`toJSONString`})}),`
`,c.jsxs(n.p,{children:[`Сериализует запись сущности в JSON-строку через `,c.jsx(n.code,{children:`await this.toJSON()`}),`, возвращая `,c.jsx(n.code,{children:`'{}'`}),` для пустого снимка.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — JSON-строка с данными записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const serialized = await item.toJSONString()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsx(n.h4,{id:`haschanges`,children:c.jsx(n.code,{children:`hasChanges`})}),`
`,c.jsxs(n.p,{children:[`Проверяет наличие несохранённых изменений полей в `,c.jsx(n.code,{children:`this.changedData`}),`, внесённых через `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если есть несохранённые изменения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasChanges()) {
  // Есть несохранённые изменения
}
`})}),`
`,c.jsx(n.h4,{id:`hasdata`,children:c.jsx(n.code,{children:`hasData`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, существует ли локальный снимок `,c.jsx(n.code,{children:`this.data`}),` и содержит ли он хотя бы одно собственное перечисляемое свойство. Доступен наследникам как внутренний type guard.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this is { getData(): TData } & TFilled & this`}),` — `,c.jsx(n.code,{children:`true`}),`, если локальный снимок не пуст.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasData()) {
  const snapshot = this.getData()
}
`})}),`
`,c.jsx(n.h4,{id:`getchangeddata`,children:c.jsx(n.code,{children:`getChangedData`})}),`
`,c.jsxs(n.p,{children:[`Возвращает неглубокую копию несохранённых полей из `,c.jsx(n.code,{children:`this.changedData`}),` или `,c.jsx(n.code,{children:`undefined`}),` при отсутствии изменений.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TData> | undefined`}),` — копия изменённых полей или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const diff = this.getChangedData()
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencolumns`,children:c.jsx(n.code,{children:`getForbiddenColumns`})}),`
`,c.jsxs(n.p,{children:[`Возвращает актуальный список запрещённых колонок для текущего состояния записи: `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`, иначе `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — список запрещённых имён колонок.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const forbidden = this.getForbiddenColumns()
`})}),`
`,c.jsx(n.h4,{id:`getrelation`,children:c.jsx(n.code,{children:`getRelation`})}),`
`,c.jsxs(n.p,{children:[`Возвращает лениво инициализируемый помощник `,c.jsx(n.code,{children:`CmsDbRelation`}),`, привязанный к `,c.jsx(n.code,{children:`() => this.getId()`}),`, `,c.jsx(n.code,{children:`this.databaseInstance`}),` и `,c.jsx(n.code,{children:`this.errorGroup`}),`, для загрузки и кэширования связанных сущностей через связующие таблицы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsDbRelation`}),` — лениво инициализируемый экземпляр помощника связей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relatedItems = await this.getRelation().getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(n.h4,{id:`getwhereid`,children:c.jsx(n.code,{children:`getWhereId`})}),`
`,c.jsxs(n.p,{children:[`Валидирует `,c.jsx(n.code,{children:`id`}),` через `,c.jsx(n.code,{children:`CmsVerification.isPositiveInteger(id)`}),` (выбрасывает `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` при невалидном ID) и формирует параметризованный SQL-предикат `,c.jsx(n.code,{children:`eq(this.getBaseTable().id, id)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number = this.getId() ?? 0`}),` — целевой идентификатор записи; по умолчанию текущий ID элемента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL`}),` — параметризованное SQL-условие равенства Drizzle.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const condition = this.getWhereId()
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsdbiddata`,children:`CmsDbIdData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — базовая структура записи CMS с первичным идентификатором.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-жизненного-цикла-и-dirty-трекинга`,children:`Архитектура жизненного цикла и Dirty-трекинга`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract`}),` чётко разделяет доверенную гидратацию и внешние мутации:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Гидратация (`,c.jsx(n.code,{children:`constructor`}),` / `,c.jsx(n.code,{children:`load`}),`)`]}),`: заполняет `,c.jsx(n.code,{children:`this.data`}),` как чистый снимок (`,c.jsx(n.code,{children:`hasChanges() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Изменение (`,c.jsx(n.code,{children:`setData`}),`)`]}),`: очищает входящие частичные поля (`,c.jsx(n.code,{children:`filterAllowedData`}),`) от `,c.jsx(n.code,{children:`undefined`}),`, ключей прототипа и запрещённых колонок текущей фазы, обновляя `,c.jsx(n.code,{children:`this.data`}),` и дельту `,c.jsx(n.code,{children:`this.changedData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сохранение (`,c.jsx(n.code,{children:`save`}),` / `,c.jsx(n.code,{children:`create`}),` / `,c.jsx(n.code,{children:`update`}),`)`]}),`: выбирает `,c.jsx(n.code,{children:`create()`}),` (полный валидированный снимок) при `,c.jsx(n.code,{children:`!hasId()`}),` или `,c.jsx(n.code,{children:`update()`}),` (минимальная валидированная дельта `,c.jsx(n.code,{children:`changedData`}),`) при `,c.jsx(n.code,{children:`hasId()`}),`, сбрасывая `,c.jsx(n.code,{children:`changedData`}),` только после подтверждения от PostgreSQL.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};