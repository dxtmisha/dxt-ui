import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbValuesAbstract - Валидация и фильтрация данных (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbvaluesabstract`,children:`Класс CmsDbValuesAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для формирования, фильтрации, валидации и постобработки данных вставки и обновления Drizzle PostgreSQL. Предоставляет переопределяемые хуки для списка запрещённых колонок, валидаторов/нормализаторов по колонкам и постобработки итогового payload.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Белый список колонок по схеме таблицы`}),` — проверяет каждый ключ входного объекта по `,c.jsx(t.code,{children:`getTableColumns(this.table)`}),` через `,c.jsx(t.code,{children:`hasKey()`}),`, автоматически отбрасывая неизвестные поля, внутренние методы Drizzle (`,c.jsx(t.code,{children:`enableRLS`}),`, `,c.jsx(t.code,{children:`getSQL`}),`, `,c.jsx(t.code,{children:`$inferSelect`}),`) и унаследованные свойства `,c.jsx(t.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от Prototype Pollution`}),` — безусловно отклоняет `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),` через `,c.jsx(t.code,{children:`isPrototypeKey()`}),`, даже если в `,c.jsx(t.code,{children:`resolveValues()`}),` передана пользовательская карта `,c.jsx(t.code,{children:`tableColumns`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Раздельные правила для создания и обновления`}),` — поддерживает независимые списки запрещённых колонок, обязательные колонки создания, валидаторы и постобработчики для `,c.jsx(t.code,{children:`create`}),` и `,c.jsx(t.code,{children:`update`}),` с логичным наследованием по умолчанию (`,c.jsx(t.code,{children:`update`}),` наследует правила `,c.jsx(t.code,{children:`create`}),`, если не переопределён).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная работа с falsy-значениями`}),` — сохраняет валидные falsy-значения (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`) как во входных данных, так и в результатах валидаторов, при этом пропуская входные `,c.jsx(t.code,{children:`undefined`}),` и исключая колонки, для которых валидатор вернул `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Иммутабельный конвейер`}),` — никогда не мутирует переданный вызывающей стороной объект и всегда возвращает новый частичный payload Drizzle.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`построители-payload`,children:`Построители payload`}),`
`,c.jsx(t.h4,{id:`buildcreatevalues`,children:c.jsx(t.code,{children:`buildCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Формирует, валидирует и выполняет постобработку объекта вставки Drizzle из необязательных входных данных создания: проверяет колонки привязанной таблицы, исключает `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`, применяет `,c.jsx(t.code,{children:`getCreateValidators()`}),`, проверяет `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),` и пропускает результат через `,c.jsx(t.code,{children:`processCreateValues()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: TInput`}),` — необязательные данные для создания записи (`,c.jsx(t.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — провалидированные и постобработанные поля для вставки Drizzle.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = this.buildCreateValues({
  id: 99, // автоматически исключается (запрещено по умолчанию)
  code: '  USERS:READ  ',
  name: '  Users Read  '
})
`})}),`
`,c.jsx(t.h4,{id:`buildupdatevalues`,children:c.jsx(t.code,{children:`buildUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Формирует, валидирует и выполняет постобработку частичного объекта обновления Drizzle из входных данных: проверяет колонки привязанной таблицы, исключает `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`, применяет `,c.jsx(t.code,{children:`getUpdateValidators()`}),` и пропускает результат через `,c.jsx(t.code,{children:`processUpdateValues()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: TInput`}),` — необязательные частичные данные для обновления записи (`,c.jsx(t.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — провалидированные и постобработанные поля для обновления Drizzle.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = this.buildUpdateValues({
  id: 99, // автоматически исключается
  name: '  Updated Name  ',
  description: null
})
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки-валидации-и-колонок`,children:`Защищённые хуки валидации и колонок`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Возвращает карту валидаторов и нормализаторов значений по имени колонки для `,c.jsx(t.code,{children:`buildCreateValues()`}),`. По умолчанию возвращает `,c.jsx(t.code,{children:`{}`}),`. Валидатор может нормализовать значение, вернуть `,c.jsx(t.code,{children:`undefined`}),` для исключения поля или выбросить доменную ошибку валидации (ошибки не перехватываются).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта функций валидации/нормализации по имени колонки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getCreateValidators(),
    code: value => CmsVerification.normalizeCode(value),
    name: value => CmsVerification.normalizeName(value)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`getupdatevalidators`,children:c.jsx(t.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(t.p,{children:[`Возвращает карту валидаторов и нормализаторов значений по имени колонки для `,c.jsx(t.code,{children:`buildUpdateValues()`}),`. По умолчанию делегирует в `,c.jsx(t.code,{children:`this.getCreateValidators()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта функций валидации/нормализации по имени колонки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getUpdateValidators(),
    name: value => CmsVerification.normalizeName(value, false)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(t.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Возвращает список имён колонок, запрещённых к ручной передаче при создании записи. По умолчанию возвращает `,c.jsx(t.code,{children:`['id']`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — список запрещённых имён колонок при создании.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdAt',
    'updatedAt'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`getforbiddenupdatecolumns`,children:c.jsx(t.code,{children:`getForbiddenUpdateColumns`})}),`
`,c.jsxs(t.p,{children:[`Возвращает список имён колонок, запрещённых к изменению при обновлении записи. По умолчанию делегирует в `,c.jsx(t.code,{children:`this.getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — список запрещённых имён колонок при обновлении.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenUpdateColumns(): readonly string[] {
  return [
    ...super.getForbiddenUpdateColumns(),
    'code'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Возвращает список имён колонок, обязательных при создании записи. По умолчанию возвращает `,c.jsx(t.code,{children:`[]`}),`. Проверяется в `,c.jsx(t.code,{children:`buildCreateValues()`}),` через `,c.jsx(t.code,{children:`validateRequiredValues()`}),` и не применяется при `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — список обязательных имён колонок при создании.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getRequiredCreateColumns(): readonly string[] {
  return [
    ...super.getRequiredCreateColumns(),
    'code',
    'name'
  ]
}
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки-постобработки-и-разрешения-значений`,children:`Защищённые хуки постобработки и разрешения значений`}),`
`,c.jsx(t.h4,{id:`processcreatevalues`,children:c.jsx(t.code,{children:`processCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Выполняет постобработку провалидированных значений перед возвратом из `,c.jsx(t.code,{children:`buildCreateValues()`}),` (например, заполнение серверных временных меток или статусов по умолчанию). Вызывается всегда, даже если `,c.jsx(t.code,{children:`input`}),` не передан или пуст. По умолчанию возвращает `,c.jsx(t.code,{children:`values`}),` без изменений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для вставки Drizzle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговые поля для вставки Drizzle.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override processCreateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processCreateValues(values),
    createdAt: new Date()
  }
}
`})}),`
`,c.jsx(t.h4,{id:`processupdatevalues`,children:c.jsx(t.code,{children:`processUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Выполняет постобработку провалидированных значений перед возвратом из `,c.jsx(t.code,{children:`buildUpdateValues()`}),` (например, обновление `,c.jsx(t.code,{children:`updatedAt`}),`). Вызывается всегда, даже если `,c.jsx(t.code,{children:`input`}),` не передан или пуст. По умолчанию возвращает `,c.jsx(t.code,{children:`values`}),` без изменений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для обновления Drizzle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговые поля для обновления Drizzle.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override processUpdateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processUpdateValues(values),
    updatedAt: new Date()
  }
}
`})}),`
`,c.jsx(t.h4,{id:`resolvevalues`,children:c.jsx(t.code,{children:`resolveValues`})}),`
`,c.jsxs(t.p,{children:[`Базовый защищённый движок фильтрации и валидации, используемый в `,c.jsx(t.code,{children:`buildCreateValues()`}),` и `,c.jsx(t.code,{children:`buildUpdateValues()`}),`. Пропускает необъектные входы и массивы, пустые объекты, значения `,c.jsx(t.code,{children:`undefined`}),`, ключи загрязнения прототипа, запрещённые колонки (поиск за `,c.jsx(t.code,{children:`O(1)`}),` через `,c.jsx(t.code,{children:`Set`}),`) и ключи, отсутствующие в `,c.jsx(t.code,{children:`tableColumns`}),`. Вызывает зарегистрированные функции-валидаторы и записывает в новый объект все результаты, отличные от `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: TInput | undefined`}),` — необязательные сырые входные данные записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tableColumns: Record<string, unknown>`}),` — карта определений колонок таблицы Drizzle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`forbiddenColumns: readonly string[]`}),` — список запрещённых имён колонок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов и нормализаторов колонок.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, unknown>`}),` — отфильтрованные и провалидированные значения колонок.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolved = this.resolveValues(
  input,
  getTableColumns(this.table),
  this.getForbiddenUpdateColumns(),
  this.getUpdateValidators()
)
`})}),`
`,c.jsx(t.h4,{id:`validaterequiredvalues`,children:c.jsx(t.code,{children:`validateRequiredValues`})}),`
`,c.jsxs(t.p,{children:[`Проверяет наличие всех обязательных разрешённых колонок из `,c.jsx(t.code,{children:`requiredColumns`}),` в подготовленных данных создания (`,c.jsx(t.code,{children:`values`}),`). Если колонка отсутствует, вызывает её зарегистрированный валидатор с `,c.jsx(t.code,{children:`undefined`}),` (заполняя возвращённое значение по умолчанию либо пробрасывая доменную ошибку валидации), а при отсутствии валидатора или возврате `,c.jsx(t.code,{children:`undefined`}),` выбрасывает `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(t.code,{children:`cms-verification:invalid`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Record<string, unknown>`}),` — подготовленные значения колонок для создания записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requiredColumns: readonly string[]`}),` — список обязательных имён колонок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов и нормализаторов колонок.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`this.validateRequiredValues(
  values,
  this.getRequiredCreateColumns(),
  this.getCreateValidators()
)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsdbupdatevalidator`,children:`CmsDbUpdateValidator`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(value: unknown) => unknown`}),` — функция валидации и нормализации значения отдельной колонки перед вставкой или обновлением в БД. Возврат `,c.jsx(t.code,{children:`undefined`}),` исключает колонку из итогового payload; выброс исключения прерывает сборку данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-конвейера-валидации`,children:`Архитектура конвейера валидации`}),`
`,c.jsxs(t.p,{children:[`Каждый вызов `,c.jsx(t.code,{children:`buildCreateValues()`}),` или `,c.jsx(t.code,{children:`buildUpdateValues()`}),` проходит строгий конвейер:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита входа`}),`: необъектные значения, массивы или пустые входные данные сразу дают `,c.jsx(t.code,{children:`{}`}),` без итерации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтр безопасности и схемы`}),`: отсеиваются `,c.jsx(t.code,{children:`undefined`}),`, ключи прототипа (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), запрещённые колонки (`,c.jsx(t.code,{children:`Set`}),`) и ключи вне `,c.jsx(t.code,{children:`getTableColumns(this.table)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация валидатором`}),`: вызывается соответствующая функция-валидатор (если зарегистрирована и является функцией), а результат попадает в payload, если не равен `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка обязательных колонок создания`}),` `,c.jsxs(t.em,{children:[`(только для `,c.jsx(t.code,{children:`create`}),`)`]}),`: вызывается `,c.jsx(t.code,{children:`validateRequiredValues()`}),` для `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, запуская валидаторы отсутствующих колонок с `,c.jsx(t.code,{children:`undefined`}),` или выбрасывая `,c.jsx(t.code,{children:`cms-verification:invalid`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Постобработка`}),`: вызывается `,c.jsx(t.code,{children:`processCreateValues()`}),` или `,c.jsx(t.code,{children:`processUpdateValues()`}),`, позволяя наследникам (например, `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`) единообразно заполнять системные колонки.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};