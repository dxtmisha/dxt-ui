import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbBasicInfoAbstract - Управление базовой информацией (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbbasicinfoabstract`,children:`Класс CmsDbBasicInfoAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, ...>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет геттеры `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`}),`, сужение их типов через `,c.jsx(t.code,{children:`TFilled`}),` и нормализацию/валидацию этих полей при создании и обновлении записей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типобезопасные геттеры базовой информации`}),` — предоставляет `,c.jsx(t.code,{children:`getName()`}),` и `,c.jsx(t.code,{children:`getDescription()`}),`, автоматически сужая возвращаемые типы до `,c.jsx(t.code,{children:`string`}),` и `,c.jsx(t.code,{children:`string | null`}),` внутри проверок `,c.jsx(t.code,{children:`if (item.hasId())`}),` через `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Автоматическая нормализация и обязательность `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`})]}),` — регистрирует `,c.jsx(t.code,{children:`CmsVerification.normalizeName`}),` и `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` в `,c.jsx(t.code,{children:`getCreateValidators()`}),` и добавляет `,c.jsx(t.code,{children:`'name'`}),` в `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, обеспечивая единую валидацию в `,c.jsx(t.code,{children:`buildCreateValues()`}),` и `,c.jsx(t.code,{children:`buildUpdateValues()`}),` и обязательное наличие `,c.jsx(t.code,{children:`'code'`}),` и `,c.jsx(t.code,{children:`'name'`}),` при создании.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Явная очистка описания`}),` — принимает пустые/пробельные строки или `,c.jsx(t.code,{children:`null`}),` для `,c.jsx(t.code,{children:`description`}),` и нормализует их в `,c.jsx(t.code,{children:`null`}),`, позволяя сбрасывать описание при обновлении, при этом отклоняя пустые или нестроковые `,c.jsx(t.code,{children:`name`}),` до обращения к БД.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная композиция иерархии`}),` — сохраняет унаследованные правила `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`systemStatus`}),` и временных меток `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`getname`,children:c.jsx(t.code,{children:`getName`})}),`
`,c.jsxs(t.p,{children:[`Возвращает отображаемое название или ключ перевода записи сущности из локального снимка данных. Сужается до `,c.jsx(t.code,{children:`string`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — название записи или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const name: string = item.getName()
}
`})}),`
`,c.jsx(t.h4,{id:`getdescription`,children:c.jsx(t.code,{children:`getDescription`})}),`
`,c.jsxs(t.p,{children:[`Возвращает необязательное описание записи или `,c.jsx(t.code,{children:`null`}),` из локального снимка данных. Сужается до `,c.jsx(t.code,{children:`string | null`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — описание записи, `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const description: string | null = item.getDescription()
}
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` валидаторами `,c.jsx(t.code,{children:`name`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeName`}),`) и `,c.jsx(t.code,{children:`description`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),`). Поскольку `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` наследует валидаторы из `,c.jsx(t.code,{children:`getCreateValidators()`}),`, оба валидатора автоматически применяются при создании и обновлении записей вместе с правилами `,c.jsx(t.code,{children:`code`}),` и `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок, включая нормализацию `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  origin:api  ',
  name: '  API Origin  ',
  description: '   '
})
// values.code === 'origin:api'
// values.name === 'API Origin'
// values.description === null
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getRequiredCreateColumns()`}),` колонкой `,c.jsx(t.code,{children:`'name'`}),`, гарантируя обязательность унаследованного `,c.jsx(t.code,{children:`'code'`}),` и `,c.jsx(t.code,{children:`'name'`}),` в `,c.jsx(t.code,{children:`buildCreateValues()`}),` при создании записи.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — список обязательных колонок при создании (`,c.jsx(t.code,{children:`['code', 'name']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.buildCreateValues({ code: 'origin:api' }) // выбрасывает ErrorCenterError (cms-verification:invalidName)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmscodetable`,children:`CmsCodeTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsDbCodeTable`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt?`}),`, `,c.jsx(t.code,{children:`updatedAt?`}),`, `,c.jsx(t.code,{children:`code`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: PgColumn`}),` — колонка отображаемого названия или ключа перевода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: PgColumn`}),` — колонка необязательного описания.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcodeitemdata`,children:`CmsDbCodeItemData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsDbCodeData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`, `,c.jsx(t.code,{children:`code`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — отображаемое название или ключ перевода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: string | null`}),` — необязательное описание или `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг и CRUD-операции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(t.code,{children:`createdAt`}),` и `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(t.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — проверка `,c.jsx(t.code,{children:`isSystem()`}),`, геттер `,c.jsx(t.code,{children:`createdOrigin`}),`, кэшируемое получение `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, асинхронный `,c.jsx(t.code,{children:`toJSON()`}),` и нормализация payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — геттер уникального кода `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`getWhereCode()`}),`, обязательность `,c.jsx(t.code,{children:`'code'`}),` при создании и нормализация/валидация `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbBasicInfoAbstract<TTable, TData, TFilled>`}),` — геттеры `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`}),`, обязательность `,c.jsx(t.code,{children:`'name'`}),` при создании и их нормализация/валидация.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};