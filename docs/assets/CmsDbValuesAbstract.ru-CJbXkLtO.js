import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbValuesAbstract - Валидация и фильтрация данных (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbvaluesabstract`,children:`Класс CmsDbValuesAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для формирования, фильтрации, валидации и постобработки данных вставки и обновления Drizzle PostgreSQL. Предоставляет переопределяемые хуки для списка запрещённых колонок, валидаторов/нормализаторов по колонкам и постобработки итогового payload.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Белый список колонок по схеме таблицы`}),` — проверяет каждый ключ входного объекта по `,c.jsx(n.code,{children:`getTableColumns(this.table)`}),` через `,c.jsx(n.code,{children:`hasKey()`}),`, автоматически отбрасывая неизвестные поля, внутренние методы Drizzle (`,c.jsx(n.code,{children:`enableRLS`}),`, `,c.jsx(n.code,{children:`getSQL`}),`, `,c.jsx(n.code,{children:`$inferSelect`}),`) и унаследованные свойства `,c.jsx(n.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от Prototype Pollution`}),` — безусловно отклоняет `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),` через `,c.jsx(n.code,{children:`isPrototypeKey()`}),`, даже если в `,c.jsx(n.code,{children:`resolveValues()`}),` передана пользовательская карта `,c.jsx(n.code,{children:`tableColumns`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Раздельные правила для создания и обновления`}),` — поддерживает независимые списки запрещённых колонок, обязательные колонки создания, валидаторы и постобработчики для `,c.jsx(n.code,{children:`create`}),` и `,c.jsx(n.code,{children:`update`}),` с логичным наследованием по умолчанию (`,c.jsx(n.code,{children:`update`}),` наследует правила `,c.jsx(n.code,{children:`create`}),`, если не переопределён).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная работа с falsy-значениями`}),` — сохраняет валидные falsy-значения (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`) как во входных данных, так и в результатах валидаторов, при этом пропуская входные `,c.jsx(n.code,{children:`undefined`}),` и исключая колонки, для которых валидатор вернул `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Иммутабельный конвейер`}),` — никогда не мутирует переданный вызывающей стороной объект и всегда возвращает новый частичный payload Drizzle.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`построители-payload`,children:`Построители payload`}),`
`,c.jsx(n.h4,{id:`buildcreatevalues`,children:c.jsx(n.code,{children:`buildCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Формирует, валидирует и выполняет постобработку объекта вставки Drizzle из необязательных входных данных создания: проверяет колонки привязанной таблицы, исключает `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`, применяет `,c.jsx(n.code,{children:`getCreateValidators()`}),`, проверяет `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),` и пропускает результат через `,c.jsx(n.code,{children:`processCreateValues()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: TInput`}),` — необязательные данные для создания записи (`,c.jsx(n.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — провалидированные и постобработанные поля для вставки Drizzle.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = this.buildCreateValues({
  id: 99, // автоматически исключается (запрещено по умолчанию)
  code: '  USERS:READ  ',
  name: '  Users Read  '
})
`})}),`
`,c.jsx(n.h4,{id:`buildupdatevalues`,children:c.jsx(n.code,{children:`buildUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Формирует, валидирует и выполняет постобработку частичного объекта обновления Drizzle из входных данных: проверяет колонки привязанной таблицы, исключает `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`, применяет `,c.jsx(n.code,{children:`getUpdateValidators()`}),` и пропускает результат через `,c.jsx(n.code,{children:`processUpdateValues()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: TInput`}),` — необязательные частичные данные для обновления записи (`,c.jsx(n.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — провалидированные и постобработанные поля для обновления Drizzle.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = this.buildUpdateValues({
  id: 99, // автоматически исключается
  name: '  Updated Name  ',
  description: null
})
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки-валидации-и-колонок`,children:`Защищённые хуки валидации и колонок`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Возвращает карту валидаторов и нормализаторов значений по имени колонки для `,c.jsx(n.code,{children:`buildCreateValues()`}),`. По умолчанию возвращает `,c.jsx(n.code,{children:`{}`}),`. Валидатор может нормализовать значение, вернуть `,c.jsx(n.code,{children:`undefined`}),` для исключения поля или выбросить доменную ошибку валидации (ошибки не перехватываются).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта функций валидации/нормализации по имени колонки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getCreateValidators(),
    code: value => CmsVerification.normalizeCode(value),
    name: value => CmsVerification.normalizeName(value)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`getupdatevalidators`,children:c.jsx(n.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(n.p,{children:[`Возвращает карту валидаторов и нормализаторов значений по имени колонки для `,c.jsx(n.code,{children:`buildUpdateValues()`}),`. По умолчанию делегирует в `,c.jsx(n.code,{children:`this.getCreateValidators()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта функций валидации/нормализации по имени колонки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getUpdateValidators(),
    name: value => CmsVerification.normalizeName(value, false)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(n.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Возвращает список имён колонок, запрещённых к ручной передаче при создании записи. По умолчанию возвращает `,c.jsx(n.code,{children:`['id']`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — список запрещённых имён колонок при создании.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdAt',
    'updatedAt'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`getforbiddenupdatecolumns`,children:c.jsx(n.code,{children:`getForbiddenUpdateColumns`})}),`
`,c.jsxs(n.p,{children:[`Возвращает список имён колонок, запрещённых к изменению при обновлении записи. По умолчанию делегирует в `,c.jsx(n.code,{children:`this.getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — список запрещённых имён колонок при обновлении.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenUpdateColumns(): readonly string[] {
  return [
    ...super.getForbiddenUpdateColumns(),
    'code'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Возвращает список имён колонок, обязательных при создании записи. По умолчанию возвращает `,c.jsx(n.code,{children:`[]`}),`. Проверяется в `,c.jsx(n.code,{children:`buildCreateValues()`}),` через `,c.jsx(n.code,{children:`validateRequiredValues()`}),` и не применяется при `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — список обязательных имён колонок при создании.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getRequiredCreateColumns(): readonly string[] {
  return [
    ...super.getRequiredCreateColumns(),
    'code',
    'name'
  ]
}
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки-постобработки-и-разрешения-значений`,children:`Защищённые хуки постобработки и разрешения значений`}),`
`,c.jsx(n.h4,{id:`processcreatevalues`,children:c.jsx(n.code,{children:`processCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Выполняет постобработку провалидированных значений перед возвратом из `,c.jsx(n.code,{children:`buildCreateValues()`}),` (например, заполнение серверных временных меток или статусов по умолчанию). Вызывается всегда, даже если `,c.jsx(n.code,{children:`input`}),` не передан или пуст. По умолчанию возвращает `,c.jsx(n.code,{children:`values`}),` без изменений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для вставки Drizzle.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговые поля для вставки Drizzle.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override processCreateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processCreateValues(values),
    createdAt: new Date()
  }
}
`})}),`
`,c.jsx(n.h4,{id:`processupdatevalues`,children:c.jsx(n.code,{children:`processUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Выполняет постобработку провалидированных значений перед возвратом из `,c.jsx(n.code,{children:`buildUpdateValues()`}),` (например, обновление `,c.jsx(n.code,{children:`updatedAt`}),`). Вызывается всегда, даже если `,c.jsx(n.code,{children:`input`}),` не передан или пуст. По умолчанию возвращает `,c.jsx(n.code,{children:`values`}),` без изменений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для обновления Drizzle.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговые поля для обновления Drizzle.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override processUpdateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processUpdateValues(values),
    updatedAt: new Date()
  }
}
`})}),`
`,c.jsx(n.h4,{id:`resolvevalues`,children:c.jsx(n.code,{children:`resolveValues`})}),`
`,c.jsxs(n.p,{children:[`Базовый защищённый движок фильтрации и валидации, используемый в `,c.jsx(n.code,{children:`buildCreateValues()`}),` и `,c.jsx(n.code,{children:`buildUpdateValues()`}),`. Пропускает необъектные входы и массивы, пустые объекты, значения `,c.jsx(n.code,{children:`undefined`}),`, ключи загрязнения прототипа, запрещённые колонки (поиск за `,c.jsx(n.code,{children:`O(1)`}),` через `,c.jsx(n.code,{children:`Set`}),`) и ключи, отсутствующие в `,c.jsx(n.code,{children:`tableColumns`}),`. Вызывает зарегистрированные функции-валидаторы и записывает в новый объект все результаты, отличные от `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: TInput | undefined`}),` — необязательные сырые входные данные записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tableColumns: Record<string, unknown>`}),` — карта определений колонок таблицы Drizzle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`forbiddenColumns: readonly string[]`}),` — список запрещённых имён колонок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов и нормализаторов колонок.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, unknown>`}),` — отфильтрованные и провалидированные значения колонок.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolved = this.resolveValues(
  input,
  getTableColumns(this.table),
  this.getForbiddenUpdateColumns(),
  this.getUpdateValidators()
)
`})}),`
`,c.jsx(n.h4,{id:`validaterequiredvalues`,children:c.jsx(n.code,{children:`validateRequiredValues`})}),`
`,c.jsxs(n.p,{children:[`Проверяет наличие всех обязательных разрешённых колонок из `,c.jsx(n.code,{children:`requiredColumns`}),` в подготовленных данных создания (`,c.jsx(n.code,{children:`values`}),`). Если колонка отсутствует, вызывает её зарегистрированный валидатор с `,c.jsx(n.code,{children:`undefined`}),` (заполняя возвращённое значение по умолчанию либо пробрасывая доменную ошибку валидации), а при отсутствии валидатора или возврате `,c.jsx(n.code,{children:`undefined`}),` выбрасывает `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(n.code,{children:`cms-verification:invalid`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Record<string, unknown>`}),` — подготовленные значения колонок для создания записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requiredColumns: readonly string[]`}),` — список обязательных имён колонок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов и нормализаторов колонок.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`this.validateRequiredValues(
  values,
  this.getRequiredCreateColumns(),
  this.getCreateValidators()
)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsdbupdatevalidator`,children:`CmsDbUpdateValidator`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(value: unknown) => unknown`}),` — функция валидации и нормализации значения отдельной колонки перед вставкой или обновлением в БД. Возврат `,c.jsx(n.code,{children:`undefined`}),` исключает колонку из итогового payload; выброс исключения прерывает сборку данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-конвейера-валидации`,children:`Архитектура конвейера валидации`}),`
`,c.jsxs(n.p,{children:[`Каждый вызов `,c.jsx(n.code,{children:`buildCreateValues()`}),` или `,c.jsx(n.code,{children:`buildUpdateValues()`}),` проходит строгий конвейер:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита входа`}),`: необъектные значения, массивы или пустые входные данные сразу дают `,c.jsx(n.code,{children:`{}`}),` без итерации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтр безопасности и схемы`}),`: отсеиваются `,c.jsx(n.code,{children:`undefined`}),`, ключи прототипа (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), запрещённые колонки (`,c.jsx(n.code,{children:`Set`}),`) и ключи вне `,c.jsx(n.code,{children:`getTableColumns(this.table)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация валидатором`}),`: вызывается соответствующая функция-валидатор (если зарегистрирована и является функцией), а результат попадает в payload, если не равен `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка обязательных колонок создания`}),` `,c.jsxs(n.em,{children:[`(только для `,c.jsx(n.code,{children:`create`}),`)`]}),`: вызывается `,c.jsx(n.code,{children:`validateRequiredValues()`}),` для `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, запуская валидаторы отсутствующих колонок с `,c.jsx(n.code,{children:`undefined`}),` или выбрасывая `,c.jsx(n.code,{children:`cms-verification:invalid`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Постобработка`}),`: вызывается `,c.jsx(n.code,{children:`processCreateValues()`}),` или `,c.jsx(n.code,{children:`processUpdateValues()`}),`, позволяя наследникам (например, `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`) единообразно заполнять системные колонки.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};