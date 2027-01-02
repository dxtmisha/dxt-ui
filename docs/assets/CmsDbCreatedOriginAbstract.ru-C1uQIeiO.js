import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbCreatedOriginAbstract - Управление источником создания (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbcreatedoriginabstract`,children:`Класс CmsDbCreatedOriginAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, ...>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет чтение поля `,c.jsx(t.code,{children:`createdOrigin`}),`, проверку системного источника (`,c.jsx(t.code,{children:`isSystem`}),`), условное сужение типа через `,c.jsx(t.code,{children:`TFilled`}),`, кэшируемое получение связанного экземпляра `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` и его снимка `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, а также нормализацию этого поля при создании и обновлении записей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типобезопасный геттер и защита системного источника`}),` — предоставляет `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, автоматически сужая возвращаемый тип внутри `,c.jsx(t.code,{children:`if (item.hasId())`}),` до `,c.jsx(t.code,{children:`string | null`}),` для сущностей с колонкой `,c.jsx(t.code,{children:`createdOrigin`}),` (и до `,c.jsx(t.code,{children:`undefined`}),` для таблиц без неё), `,c.jsx(t.code,{children:`isSystem()`}),` для проверки равенства нормализованного кода `,c.jsx(t.code,{children:`'system'`}),` у сохранённой записи (`,c.jsx(t.code,{children:`hasId()`}),`), а также защиту системных записей (`,c.jsx(t.code,{children:`isSystem()`}),`) от изменений и удаления через `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`update()`}),` и `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированный кэш связанного источника`}),` — лениво импортирует и кэширует загруженный `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` на уровне экземпляра (без циклических ESM-зависимостей), автоматически сбрасывает кэш и защищает его от устаревших in-flight ответов при изменении `,c.jsx(t.code,{children:`createdOrigin`}),`, пустом/невалидном коде, отсутствии записи в БД или вызове `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Раздельные методы для класса и записи`}),` — предоставляет `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),` для работы с экземпляром `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` и `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` для получения клонированного снимка записи `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обогащённая асинхронная JSON-сериализация`}),` — переопределяет `,c.jsx(t.code,{children:`toJSON()`}),` для загрузки `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` и добавления поля `,c.jsx(t.code,{children:`createdOriginData`}),` к снимку записи при его наличии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая нормализация payload`}),` — регистрирует `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` для `,c.jsx(t.code,{children:`createdOrigin`}),` в `,c.jsx(t.code,{children:`getCreateValidators()`}),`, преобразуя пробельные и нестроковые значения в `,c.jsx(t.code,{children:`null`}),` в `,c.jsx(t.code,{children:`buildCreateValues()`}),` и `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`issystem`,children:c.jsx(t.code,{children:`isSystem`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, была ли сохранённая запись создана системным источником (`,c.jsx(t.code,{children:`this.hasId() && this.getCreatedOriginCode() === 'system'`}),`). Обрезает крайние пробелы через `,c.jsx(t.code,{children:`getCreatedOriginCode()`}),` и возвращает `,c.jsx(t.code,{children:`false`}),`, если запись не имеет валидного ID (`,c.jsx(t.code,{children:`!hasId()`}),`), либо `,c.jsx(t.code,{children:`createdOrigin`}),` пуст, равен `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`, некорректен или отличается от `,c.jsx(t.code,{children:`'system'`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`hasId()`}),` истинен и нормализованный код источника создания равен `,c.jsx(t.code,{children:`'system'`}),`, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.isSystem()) {
  // Запрещаем удаление системных записей
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedorigin`,children:c.jsx(t.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Возвращает код источника создания записи или `,c.jsx(t.code,{children:`null`}),` из локального снимка данных. Сужается до `,c.jsx(t.code,{children:`string | null`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — код источника создания, `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const originCode: string | null = item.getCreatedOrigin()
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedorigindata`,children:c.jsx(t.code,{children:`getCreatedOriginData`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или берёт из кэша) и возвращает неглубокую копию записи `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, соответствующей коду `,c.jsx(t.code,{children:`createdOrigin`}),` текущей сущности, либо `,c.jsx(t.code,{children:`undefined`}),`, если код не задан, некорректен или запись не найдена в БД.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOrigin | undefined>`}),` — копия записи источника создания или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originData = await item.getCreatedOriginData()
if (originData) {
  console.log(originData.name)
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedoriginitem`,children:c.jsx(t.code,{children:`getCreatedOriginItem`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или возвращает из кэша) связанный экземпляр `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` по нормализованному коду `,c.jsx(t.code,{children:`createdOrigin`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),` без обращения к БД при пустом, пробельном или некорректном коде, а также очищает кэш, если запись не найдена.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOriginItem | undefined>`}),` — кэшированный или загруженный экземпляр `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),`, либо `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originItem = await item.getCreatedOriginItem()
if (originItem?.hasId()) {
  console.log(originItem.getCode(), originItem.getName())
}
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Делегирует в `,c.jsx(t.code,{children:`super.setData(data)`}),`, но игнорирует изменения для сохранённых системных записей (`,c.jsx(t.code,{children:`isSystem()`}),`), чтобы предотвратить снятие или перезапись системной метки.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — необязательные частичные или полные данные записи сущности.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({ createdOrigin: 'admin' })
`})}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет несохранённые изменения через `,c.jsx(t.code,{children:`super.update()`}),`, но сразу выбрасывает ошибку `,c.jsx(t.code,{children:`this.errorGroup:update`}),` до обращения к БД при попытке обновить сохранённую системную запись (`,c.jsx(t.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.update()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Очищает кэшированный экземпляр `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` и вызывает `,c.jsx(t.code,{children:`super.reset()`}),` для сброса локального снимка записи и несохранённых изменений.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(t.h4,{id:`delete`,children:c.jsx(t.code,{children:`delete`})}),`
`,c.jsxs(t.p,{children:[`Безвозвратно удаляет запись через `,c.jsx(t.code,{children:`super.delete()`}),`, но сразу выбрасывает ошибку `,c.jsx(t.code,{children:`this.errorGroup:delete`}),` до обращения к БД при попытке удалить сохранённую системную запись (`,c.jsx(t.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Возвращает неглубокую копию записи сущности с загруженным полем `,c.jsx(t.code,{children:`createdOriginData`}),` (`,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`) при наличии связанного источника создания или `,c.jsx(t.code,{children:`undefined`}),`, если локальный снимок пуст.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsDbCreatedOriginJson<TData> | undefined>`}),` — копия записи сущности с необязательным `,c.jsx(t.code,{children:`createdOriginData`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await item.toJSON()
// { ...record, createdOriginData?: CmsCreatedOrigin }
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(t.h4,{id:`getcreatedorigincode`,children:c.jsx(t.code,{children:`getCreatedOriginCode`})}),`
`,c.jsxs(t.p,{children:[`Нормализует текущее значение `,c.jsx(t.code,{children:`createdOrigin`}),` через `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(..., false)`}),` без выброса исключения, возвращая `,c.jsx(t.code,{children:`undefined`}),`, если значение пустое, нестроковое или содержит пробельные символы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — нормализованный код источника создания или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected hasValidOriginCode(): boolean {
  return this.getCreatedOriginCode() !== undefined
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` валидатором `,c.jsx(t.code,{children:`createdOrigin`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),`). Поскольку `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` наследует валидаторы из `,c.jsx(t.code,{children:`getCreateValidators()`}),`, поле `,c.jsx(t.code,{children:`createdOrigin`}),` автоматически нормализуется при создании и обновлении записей.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок, включая нормализацию `,c.jsx(t.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  createdOrigin: '  admin  '
})
// values.createdOrigin === 'admin'
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: PgColumn`}),` — необязательная колонка кода источника создания.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcreatedorigindata`,children:`CmsDbCreatedOriginData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsDbItemData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — необязательный код источника создания или `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcreatedoriginjson`,children:`CmsDbCreatedOriginJson`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`TData`}),` (по умолчанию `,c.jsx(t.code,{children:`CmsDbCreatedOriginData`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` — необязательный снимок связанной записи источника создания.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг, ленивый `,c.jsx(t.code,{children:`CmsDbRelation`}),` и CRUD-операции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(t.code,{children:`createdAt`}),` и `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(t.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — проверка `,c.jsx(t.code,{children:`isSystem()`}),`, защита системных записей в `,c.jsx(t.code,{children:`setData()`}),`/`,c.jsx(t.code,{children:`update()`}),`/`,c.jsx(t.code,{children:`delete()`}),`, геттер `,c.jsx(t.code,{children:`createdOrigin`}),`, кэшируемое получение `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, асинхронный `,c.jsx(t.code,{children:`toJSON()`}),` и нормализация payload.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};