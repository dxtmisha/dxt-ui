import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbCreatedOriginAbstract - Управление источником создания (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbcreatedoriginabstract`,children:`Класс CmsDbCreatedOriginAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, ...>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет чтение поля `,c.jsx(n.code,{children:`createdOrigin`}),`, проверку системного источника (`,c.jsx(n.code,{children:`isSystem`}),`), условное сужение типа через `,c.jsx(n.code,{children:`TFilled`}),`, кэшируемое получение связанного экземпляра `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` и его снимка `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, а также нормализацию этого поля при создании и обновлении записей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типобезопасный геттер и защита системного источника`}),` — предоставляет `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, автоматически сужая возвращаемый тип внутри `,c.jsx(n.code,{children:`if (item.hasId())`}),` до `,c.jsx(n.code,{children:`string | null`}),` для сущностей с колонкой `,c.jsx(n.code,{children:`createdOrigin`}),` (и до `,c.jsx(n.code,{children:`undefined`}),` для таблиц без неё), `,c.jsx(n.code,{children:`isSystem()`}),` для проверки равенства нормализованного кода `,c.jsx(n.code,{children:`'system'`}),` у сохранённой записи (`,c.jsx(n.code,{children:`hasId()`}),`), а также защиту системных записей (`,c.jsx(n.code,{children:`isSystem()`}),`) от изменений и удаления через `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`update()`}),` и `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированный кэш связанного источника`}),` — лениво импортирует и кэширует загруженный `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` на уровне экземпляра (без циклических ESM-зависимостей), автоматически сбрасывает кэш и защищает его от устаревших in-flight ответов при изменении `,c.jsx(n.code,{children:`createdOrigin`}),`, пустом/невалидном коде, отсутствии записи в БД или вызове `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Раздельные методы для класса и записи`}),` — предоставляет `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` для работы с экземпляром `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` и `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` для получения клонированного снимка записи `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обогащённая асинхронная JSON-сериализация`}),` — переопределяет `,c.jsx(n.code,{children:`toJSON()`}),` для загрузки `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` и добавления поля `,c.jsx(n.code,{children:`createdOriginData`}),` к снимку записи при его наличии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая нормализация payload`}),` — регистрирует `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` для `,c.jsx(n.code,{children:`createdOrigin`}),` в `,c.jsx(n.code,{children:`getCreateValidators()`}),`, преобразуя пробельные и нестроковые значения в `,c.jsx(n.code,{children:`null`}),` в `,c.jsx(n.code,{children:`buildCreateValues()`}),` и `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`issystem`,children:c.jsx(n.code,{children:`isSystem`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, была ли сохранённая запись создана системным источником (`,c.jsx(n.code,{children:`this.hasId() && this.getCreatedOriginCode() === 'system'`}),`). Обрезает крайние пробелы через `,c.jsx(n.code,{children:`getCreatedOriginCode()`}),` и возвращает `,c.jsx(n.code,{children:`false`}),`, если запись не имеет валидного ID (`,c.jsx(n.code,{children:`!hasId()`}),`), либо `,c.jsx(n.code,{children:`createdOrigin`}),` пуст, равен `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`, некорректен или отличается от `,c.jsx(n.code,{children:`'system'`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`hasId()`}),` истинен и нормализованный код источника создания равен `,c.jsx(n.code,{children:`'system'`}),`, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.isSystem()) {
  // Запрещаем удаление системных записей
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedorigin`,children:c.jsx(n.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Возвращает код источника создания записи или `,c.jsx(n.code,{children:`null`}),` из локального снимка данных. Сужается до `,c.jsx(n.code,{children:`string | null`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — код источника создания, `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const originCode: string | null = item.getCreatedOrigin()
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedorigindata`,children:c.jsx(n.code,{children:`getCreatedOriginData`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или берёт из кэша) и возвращает неглубокую копию записи `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, соответствующей коду `,c.jsx(n.code,{children:`createdOrigin`}),` текущей сущности, либо `,c.jsx(n.code,{children:`undefined`}),`, если код не задан, некорректен или запись не найдена в БД.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOrigin | undefined>`}),` — копия записи источника создания или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originData = await item.getCreatedOriginData()
if (originData) {
  console.log(originData.name)
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedoriginitem`,children:c.jsx(n.code,{children:`getCreatedOriginItem`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или возвращает из кэша) связанный экземпляр `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` по нормализованному коду `,c.jsx(n.code,{children:`createdOrigin`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),` без обращения к БД при пустом, пробельном или некорректном коде, а также очищает кэш, если запись не найдена.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOriginItem | undefined>`}),` — кэшированный или загруженный экземпляр `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),`, либо `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originItem = await item.getCreatedOriginItem()
if (originItem?.hasId()) {
  console.log(originItem.getCode(), originItem.getName())
}
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Делегирует в `,c.jsx(n.code,{children:`super.setData(data)`}),`, но игнорирует изменения для сохранённых системных записей (`,c.jsx(n.code,{children:`isSystem()`}),`), чтобы предотвратить снятие или перезапись системной метки.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — необязательные частичные или полные данные записи сущности.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({ createdOrigin: 'admin' })
`})}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет несохранённые изменения через `,c.jsx(n.code,{children:`super.update()`}),`, но сразу выбрасывает ошибку `,c.jsx(n.code,{children:`this.errorGroup:update`}),` до обращения к БД при попытке обновить сохранённую системную запись (`,c.jsx(n.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.update()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Очищает кэшированный экземпляр `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` и вызывает `,c.jsx(n.code,{children:`super.reset()`}),` для сброса локального снимка записи и несохранённых изменений.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(n.h4,{id:`delete`,children:c.jsx(n.code,{children:`delete`})}),`
`,c.jsxs(n.p,{children:[`Безвозвратно удаляет запись через `,c.jsx(n.code,{children:`super.delete()`}),`, но сразу выбрасывает ошибку `,c.jsx(n.code,{children:`this.errorGroup:delete`}),` до обращения к БД при попытке удалить сохранённую системную запись (`,c.jsx(n.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Возвращает неглубокую копию записи сущности с загруженным полем `,c.jsx(n.code,{children:`createdOriginData`}),` (`,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`) при наличии связанного источника создания или `,c.jsx(n.code,{children:`undefined`}),`, если локальный снимок пуст.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsDbCreatedOriginJson<TData> | undefined>`}),` — копия записи сущности с необязательным `,c.jsx(n.code,{children:`createdOriginData`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await item.toJSON()
// { ...record, createdOriginData?: CmsCreatedOrigin }
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(n.h4,{id:`getcreatedorigincode`,children:c.jsx(n.code,{children:`getCreatedOriginCode`})}),`
`,c.jsxs(n.p,{children:[`Нормализует текущее значение `,c.jsx(n.code,{children:`createdOrigin`}),` через `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(..., false)`}),` без выброса исключения, возвращая `,c.jsx(n.code,{children:`undefined`}),`, если значение пустое, нестроковое или содержит пробельные символы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — нормализованный код источника создания или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected hasValidOriginCode(): boolean {
  return this.getCreatedOriginCode() !== undefined
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` валидатором `,c.jsx(n.code,{children:`createdOrigin`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),`). Поскольку `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` наследует валидаторы из `,c.jsx(n.code,{children:`getCreateValidators()`}),`, поле `,c.jsx(n.code,{children:`createdOrigin`}),` автоматически нормализуется при создании и обновлении записей.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок, включая нормализацию `,c.jsx(n.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  createdOrigin: '  admin  '
})
// values.createdOrigin === 'admin'
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: PgColumn`}),` — необязательная колонка кода источника создания.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcreatedorigindata`,children:`CmsDbCreatedOriginData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsDbItemData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — необязательный код источника создания или `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcreatedoriginjson`,children:`CmsDbCreatedOriginJson`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`TData`}),` (по умолчанию `,c.jsx(n.code,{children:`CmsDbCreatedOriginData`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` — необязательный снимок связанной записи источника создания.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг, ленивый `,c.jsx(n.code,{children:`CmsDbRelation`}),` и CRUD-операции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(n.code,{children:`createdAt`}),` и `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(n.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — проверка `,c.jsx(n.code,{children:`isSystem()`}),`, защита системных записей в `,c.jsx(n.code,{children:`setData()`}),`/`,c.jsx(n.code,{children:`update()`}),`/`,c.jsx(n.code,{children:`delete()`}),`, геттер `,c.jsx(n.code,{children:`createdOrigin`}),`, кэшируемое получение `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, асинхронный `,c.jsx(n.code,{children:`toJSON()`}),` и нормализация payload.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};