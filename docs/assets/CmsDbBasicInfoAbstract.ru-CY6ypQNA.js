import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbBasicInfoAbstract - Управление базовой информацией (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbbasicinfoabstract`,children:`Класс CmsDbBasicInfoAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, ...>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет геттеры `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`}),`, сужение их типов через `,c.jsx(n.code,{children:`TFilled`}),` и нормализацию/валидацию этих полей при создании и обновлении записей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типобезопасные геттеры базовой информации`}),` — предоставляет `,c.jsx(n.code,{children:`getName()`}),` и `,c.jsx(n.code,{children:`getDescription()`}),`, автоматически сужая возвращаемые типы до `,c.jsx(n.code,{children:`string`}),` и `,c.jsx(n.code,{children:`string | null`}),` внутри проверок `,c.jsx(n.code,{children:`if (item.hasId())`}),` через `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Автоматическая нормализация и обязательность `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`})]}),` — регистрирует `,c.jsx(n.code,{children:`CmsVerification.normalizeName`}),` и `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` в `,c.jsx(n.code,{children:`getCreateValidators()`}),` и добавляет `,c.jsx(n.code,{children:`'name'`}),` в `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, обеспечивая единую валидацию в `,c.jsx(n.code,{children:`buildCreateValues()`}),` и `,c.jsx(n.code,{children:`buildUpdateValues()`}),` и обязательное наличие `,c.jsx(n.code,{children:`'code'`}),` и `,c.jsx(n.code,{children:`'name'`}),` при создании.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Явная очистка описания`}),` — принимает пустые/пробельные строки или `,c.jsx(n.code,{children:`null`}),` для `,c.jsx(n.code,{children:`description`}),` и нормализует их в `,c.jsx(n.code,{children:`null`}),`, позволяя сбрасывать описание при обновлении, при этом отклоняя пустые или нестроковые `,c.jsx(n.code,{children:`name`}),` до обращения к БД.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная композиция иерархии`}),` — сохраняет унаследованные правила `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`systemStatus`}),` и временных меток `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`getname`,children:c.jsx(n.code,{children:`getName`})}),`
`,c.jsxs(n.p,{children:[`Возвращает отображаемое название или ключ перевода записи сущности из локального снимка данных. Сужается до `,c.jsx(n.code,{children:`string`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — название записи или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const name: string = item.getName()
}
`})}),`
`,c.jsx(n.h4,{id:`getdescription`,children:c.jsx(n.code,{children:`getDescription`})}),`
`,c.jsxs(n.p,{children:[`Возвращает необязательное описание записи или `,c.jsx(n.code,{children:`null`}),` из локального снимка данных. Сужается до `,c.jsx(n.code,{children:`string | null`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — описание записи, `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const description: string | null = item.getDescription()
}
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` валидаторами `,c.jsx(n.code,{children:`name`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeName`}),`) и `,c.jsx(n.code,{children:`description`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),`). Поскольку `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` наследует валидаторы из `,c.jsx(n.code,{children:`getCreateValidators()`}),`, оба валидатора автоматически применяются при создании и обновлении записей вместе с правилами `,c.jsx(n.code,{children:`code`}),` и `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок, включая нормализацию `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  origin:api  ',
  name: '  API Origin  ',
  description: '   '
})
// values.code === 'origin:api'
// values.name === 'API Origin'
// values.description === null
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getRequiredCreateColumns()`}),` колонкой `,c.jsx(n.code,{children:`'name'`}),`, гарантируя обязательность унаследованного `,c.jsx(n.code,{children:`'code'`}),` и `,c.jsx(n.code,{children:`'name'`}),` в `,c.jsx(n.code,{children:`buildCreateValues()`}),` при создании записи.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — список обязательных колонок при создании (`,c.jsx(n.code,{children:`['code', 'name']`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.buildCreateValues({ code: 'origin:api' }) // выбрасывает ErrorCenterError (cms-verification:invalidName)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmscodetable`,children:`CmsCodeTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsDbCodeTable`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt?`}),`, `,c.jsx(n.code,{children:`updatedAt?`}),`, `,c.jsx(n.code,{children:`code`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: PgColumn`}),` — колонка отображаемого названия или ключа перевода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: PgColumn`}),` — колонка необязательного описания.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcodeitemdata`,children:`CmsDbCodeItemData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsDbCodeData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`, `,c.jsx(n.code,{children:`code`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — отображаемое название или ключ перевода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: string | null`}),` — необязательное описание или `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг и CRUD-операции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(n.code,{children:`createdAt`}),` и `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(n.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — проверка `,c.jsx(n.code,{children:`isSystem()`}),`, геттер `,c.jsx(n.code,{children:`createdOrigin`}),`, кэшируемое получение `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, асинхронный `,c.jsx(n.code,{children:`toJSON()`}),` и нормализация payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — геттер уникального кода `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`getWhereCode()`}),`, обязательность `,c.jsx(n.code,{children:`'code'`}),` при создании и нормализация/валидация `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbBasicInfoAbstract<TTable, TData, TFilled>`}),` — геттеры `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`}),`, обязательность `,c.jsx(n.code,{children:`'name'`}),` при создании и их нормализация/валидация.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};