import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbCodeAbstract - Управление уникальным кодом (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbcodeabstract`,children:`Класс CmsDbCodeAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbCodeAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, ...>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет чтение уникального кода `,c.jsx(t.code,{children:`code`}),`, сужение его типа, загрузку записи по коду (`,c.jsx(t.code,{children:`loadByCode`}),`), формирование SQL-условия равенства (`,c.jsx(t.code,{children:`getWhereCode`}),`) и нормализацию/валидацию `,c.jsx(t.code,{children:`code`}),` при создании и обновлении записей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типобезопасный геттер кода`}),` — предоставляет `,c.jsx(t.code,{children:`getCode()`}),` и автоматически сужает возвращаемый тип до `,c.jsx(t.code,{children:`string`}),` внутри проверок `,c.jsx(t.code,{children:`if (item.hasId())`}),` через `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Загрузка записи по коду (`,c.jsx(t.code,{children:`loadByCode`}),`)`]}),` — загружает запись из привязанной таблицы по уникальному `,c.jsx(t.code,{children:`code`}),` в локальный снимок по аналогии с `,c.jsx(t.code,{children:`load(id)`}),` (сбрасывает снимок без обращения к БД при невалидном коде и сохраняет текущее состояние при ошибке запроса).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Автоматическая нормализация, валидация и обязательность `,c.jsx(t.code,{children:`code`})]}),` — регистрирует `,c.jsx(t.code,{children:`CmsVerification.normalizeCode`}),` в `,c.jsx(t.code,{children:`getCreateValidators()`}),` и добавляет `,c.jsx(t.code,{children:`'code'`}),` в `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, благодаря чему `,c.jsx(t.code,{children:`code`}),` автоматически очищается и проверяется в `,c.jsx(t.code,{children:`buildCreateValues()`}),` и `,c.jsx(t.code,{children:`buildUpdateValues()`}),`, а его отсутствие при создании отклоняется с ошибкой `,c.jsx(t.code,{children:`invalidCode`}),` без нарушения правил `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Минимальный контракт схемы`}),` — требует только колонку `,c.jsx(t.code,{children:`code`}),` (`,c.jsx(t.code,{children:`CmsDbCodeTable`}),` / `,c.jsx(t.code,{children:`CmsDbCodeData`}),`) без привязки к колонкам `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`getcode`,children:c.jsx(t.code,{children:`getCode`})}),`
`,c.jsxs(t.p,{children:[`Возвращает уникальный код `,c.jsx(t.code,{children:`code`}),` записи сущности из локального снимка данных. Сужается до `,c.jsx(t.code,{children:`string`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — уникальный код записи или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const code: string = item.getCode()
}
`})}),`
`,c.jsx(t.h4,{id:`loadbycode`,children:c.jsx(t.code,{children:`loadByCode`})}),`
`,c.jsxs(t.p,{children:[`Загружает запись сущности по уникальному `,c.jsx(t.code,{children:`code`}),` из базы данных в локальный снимок, очищает несохранённые изменения (`,c.jsx(t.code,{children:`changedData`}),`) и сбрасывает кэшированные списки связей (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`). Если переданный код пустой или содержит пробельные символы, выбрасывает `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),` при `,c.jsx(t.code,{children:`isError = true`}),` или сбрасывает локальный снимок без обращения к БД по умолчанию (`,c.jsx(t.code,{children:`isError = false`}),`). При ошибке запроса к БД текущее состояние и кэш связей сохраняются.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — уникальный код записи (автоматически очищается от крайних пробелов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError?: boolean`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),` при некорректном `,c.jsx(t.code,{children:`code`}),` (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр сущности с обновлённым или сброшенным снимком.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.loadByCode('  origin:system  ')
if (item.hasId()) {
  console.log(item.getCode()) // 'origin:system'
}
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` валидатором `,c.jsx(t.code,{children:`code`}),`, делегирующим проверку в `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(value)`}),`. Поскольку `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` наследует валидаторы из `,c.jsx(t.code,{children:`getCreateValidators()`}),`, этот валидатор автоматически применяется и при создании, и при обновлении записей с сохранением раздельных правил `,c.jsx(t.code,{children:`systemStatus`}),` из `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок, включая нормализацию `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  users:read  '
})
// values.code === 'users:read'
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getRequiredCreateColumns()`}),` колонкой `,c.jsx(t.code,{children:`'code'`}),`, гарантируя проверку обязательного непустого `,c.jsx(t.code,{children:`code`}),` в `,c.jsx(t.code,{children:`buildCreateValues()`}),` даже при его отсутствии во входном объекте.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — список обязательных колонок при создании, включая `,c.jsx(t.code,{children:`'code'`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.buildCreateValues({}) // выбрасывает ErrorCenterError (cms-verification:invalidCode)
`})}),`
`,c.jsx(t.h4,{id:`getwherecode`,children:c.jsx(t.code,{children:`getWhereCode`})}),`
`,c.jsxs(t.p,{children:[`Формирует SQL-условие Drizzle `,c.jsx(t.code,{children:`eq(this.getBaseTable().code, normalizedCode)`}),` для указанного или текущего кода сущности. Выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`cms-verification:invalidCode`}),`), если код пустой или содержит пробельные символы.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = this.getCode() ?? ''`}),` — уникальный код записи; по умолчанию берётся код из текущего снимка.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SQL`}),` — SQL-условие равенства Drizzle по колонке `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const whereClause = this.getWhereCode('users:read')
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsdbcodetable`,children:`CmsDbCodeTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsIdTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: PgColumn`}),` — колонка уникального кода записи.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcodedata`,children:`CmsDbCodeData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsDbCreatedOriginData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`, `,c.jsx(t.code,{children:`createdOrigin?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — уникальный код записи.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг, ленивый `,c.jsx(t.code,{children:`CmsDbRelation`}),` и CRUD-операции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(t.code,{children:`createdAt`}),` и `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(t.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — проверка `,c.jsx(t.code,{children:`isSystem()`}),`, геттер `,c.jsx(t.code,{children:`createdOrigin`}),`, кэшируемое получение `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, асинхронный `,c.jsx(t.code,{children:`toJSON()`}),` и нормализация payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — геттер уникального кода `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`getWhereCode()`}),`, обязательность `,c.jsx(t.code,{children:`'code'`}),` при создании и нормализация/валидация `,c.jsx(t.code,{children:`code`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};