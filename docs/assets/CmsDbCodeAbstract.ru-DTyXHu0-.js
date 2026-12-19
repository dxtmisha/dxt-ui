import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbCodeAbstract - Управление уникальным кодом (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbcodeabstract`,children:`Класс CmsDbCodeAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbCodeAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, ...>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет чтение уникального кода `,c.jsx(n.code,{children:`code`}),`, сужение его типа, загрузку записи по коду (`,c.jsx(n.code,{children:`loadByCode`}),`), формирование SQL-условия равенства (`,c.jsx(n.code,{children:`getWhereCode`}),`) и нормализацию/валидацию `,c.jsx(n.code,{children:`code`}),` при создании и обновлении записей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типобезопасный геттер кода`}),` — предоставляет `,c.jsx(n.code,{children:`getCode()`}),` и автоматически сужает возвращаемый тип до `,c.jsx(n.code,{children:`string`}),` внутри проверок `,c.jsx(n.code,{children:`if (item.hasId())`}),` через `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Загрузка записи по коду (`,c.jsx(n.code,{children:`loadByCode`}),`)`]}),` — загружает запись из привязанной таблицы по уникальному `,c.jsx(n.code,{children:`code`}),` в локальный снимок по аналогии с `,c.jsx(n.code,{children:`load(id)`}),` (сбрасывает снимок без обращения к БД при невалидном коде и сохраняет текущее состояние при ошибке запроса).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Автоматическая нормализация, валидация и обязательность `,c.jsx(n.code,{children:`code`})]}),` — регистрирует `,c.jsx(n.code,{children:`CmsVerification.normalizeCode`}),` в `,c.jsx(n.code,{children:`getCreateValidators()`}),` и добавляет `,c.jsx(n.code,{children:`'code'`}),` в `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, благодаря чему `,c.jsx(n.code,{children:`code`}),` автоматически очищается и проверяется в `,c.jsx(n.code,{children:`buildCreateValues()`}),` и `,c.jsx(n.code,{children:`buildUpdateValues()`}),`, а его отсутствие при создании отклоняется с ошибкой `,c.jsx(n.code,{children:`invalidCode`}),` без нарушения правил `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Минимальный контракт схемы`}),` — требует только колонку `,c.jsx(n.code,{children:`code`}),` (`,c.jsx(n.code,{children:`CmsDbCodeTable`}),` / `,c.jsx(n.code,{children:`CmsDbCodeData`}),`) без привязки к колонкам `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`getcode`,children:c.jsx(n.code,{children:`getCode`})}),`
`,c.jsxs(n.p,{children:[`Возвращает уникальный код `,c.jsx(n.code,{children:`code`}),` записи сущности из локального снимка данных. Сужается до `,c.jsx(n.code,{children:`string`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — уникальный код записи или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const code: string = item.getCode()
}
`})}),`
`,c.jsx(n.h4,{id:`loadbycode`,children:c.jsx(n.code,{children:`loadByCode`})}),`
`,c.jsxs(n.p,{children:[`Загружает запись сущности по уникальному `,c.jsx(n.code,{children:`code`}),` из базы данных в локальный снимок, очищает несохранённые изменения (`,c.jsx(n.code,{children:`changedData`}),`) и сбрасывает кэшированные списки связей (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`). Если переданный код пустой или содержит пробельные символы, выбрасывает `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` при `,c.jsx(n.code,{children:`isError = true`}),` или сбрасывает локальный снимок без обращения к БД по умолчанию (`,c.jsx(n.code,{children:`isError = false`}),`). При ошибке запроса к БД текущее состояние и кэш связей сохраняются.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — уникальный код записи (автоматически очищается от крайних пробелов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError?: boolean`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` при некорректном `,c.jsx(n.code,{children:`code`}),` (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр сущности с обновлённым или сброшенным снимком.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.loadByCode('  origin:system  ')
if (item.hasId()) {
  console.log(item.getCode()) // 'origin:system'
}
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` валидатором `,c.jsx(n.code,{children:`code`}),`, делегирующим проверку в `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(value)`}),`. Поскольку `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` наследует валидаторы из `,c.jsx(n.code,{children:`getCreateValidators()`}),`, этот валидатор автоматически применяется и при создании, и при обновлении записей с сохранением раздельных правил `,c.jsx(n.code,{children:`systemStatus`}),` из `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок, включая нормализацию `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  users:read  '
})
// values.code === 'users:read'
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getRequiredCreateColumns()`}),` колонкой `,c.jsx(n.code,{children:`'code'`}),`, гарантируя проверку обязательного непустого `,c.jsx(n.code,{children:`code`}),` в `,c.jsx(n.code,{children:`buildCreateValues()`}),` даже при его отсутствии во входном объекте.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — список обязательных колонок при создании, включая `,c.jsx(n.code,{children:`'code'`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.buildCreateValues({}) // выбрасывает ErrorCenterError (cms-verification:invalidCode)
`})}),`
`,c.jsx(n.h4,{id:`getwherecode`,children:c.jsx(n.code,{children:`getWhereCode`})}),`
`,c.jsxs(n.p,{children:[`Формирует SQL-условие Drizzle `,c.jsx(n.code,{children:`eq(this.getBaseTable().code, normalizedCode)`}),` для указанного или текущего кода сущности. Выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`cms-verification:invalidCode`}),`), если код пустой или содержит пробельные символы.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = this.getCode() ?? ''`}),` — уникальный код записи; по умолчанию берётся код из текущего снимка.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SQL`}),` — SQL-условие равенства Drizzle по колонке `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const whereClause = this.getWhereCode('users:read')
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsdbcodetable`,children:`CmsDbCodeTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsIdTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: PgColumn`}),` — колонка уникального кода записи.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcodedata`,children:`CmsDbCodeData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsDbCreatedOriginData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`, `,c.jsx(n.code,{children:`createdOrigin?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — уникальный код записи.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг, ленивый `,c.jsx(n.code,{children:`CmsDbRelation`}),` и CRUD-операции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(n.code,{children:`createdAt`}),` и `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(n.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — проверка `,c.jsx(n.code,{children:`isSystem()`}),`, геттер `,c.jsx(n.code,{children:`createdOrigin`}),`, кэшируемое получение `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, асинхронный `,c.jsx(n.code,{children:`toJSON()`}),` и нормализация payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — геттер уникального кода `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`getWhereCode()`}),`, обязательность `,c.jsx(n.code,{children:`'code'`}),` при создании и нормализация/валидация `,c.jsx(n.code,{children:`code`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};