import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbSystemStatusAbstract - Управление системным статусом (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbsystemstatusabstract`,children:`Класс CmsDbSystemStatusAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, ...>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет геттер `,c.jsx(t.code,{children:`systemStatus`}),`, сужение его типа, синхронные цепочечные методы смены статуса (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) и валидацию статуса при создании и обновлении записей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типобезопасный геттер статуса`}),` — предоставляет `,c.jsx(t.code,{children:`getSystemStatus()`}),` и автоматически сужает возвращаемый тип до `,c.jsx(t.code,{children:`CmsSystemStatus`}),` внутри проверок `,c.jsx(t.code,{children:`if (item.hasId())`}),` через `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронные цепочечные переходы`}),` — `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),` и `,c.jsx(t.code,{children:`softDelete()`}),` обновляют `,c.jsx(t.code,{children:`systemStatus`}),` локально через `,c.jsx(t.code,{children:`setData()`}),` без скрытых запросов к БД, позволяя объединять несколько правок в один вызов `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` или `,c.jsx(t.code,{children:`create()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Проверка статуса без аллокаций (`,c.jsx(t.code,{children:`isSystemStatus`}),`)`]}),` — валидирует значения за `,c.jsx(t.code,{children:`O(1)`}),` по предвычисленному `,c.jsx(t.code,{children:`Set`}),` допустимых значений `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, `,c.jsx(t.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Валидация для `,c.jsx(t.code,{children:`create`}),` и `,c.jsx(t.code,{children:`update`})]}),` — нормализует недопустимые значения `,c.jsx(t.code,{children:`systemStatus`}),` в `,c.jsx(t.code,{children:`CmsSystemStatus.active`}),` при создании и исключает недопустимые значения при обновлении (корректно работая в связке с защитой от пустого `,c.jsx(t.code,{children:`UPDATE`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-геттеры-и-сеттеры-статуса`,children:`Публичные геттеры и сеттеры статуса`}),`
`,c.jsx(t.h4,{id:`getsystemstatus`,children:c.jsx(t.code,{children:`getSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`systemStatus`}),` записи сущности из локального снимка данных. Сужается до `,c.jsx(t.code,{children:`CmsSystemStatus`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsSystemStatus | undefined`}),` — системный статус или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const status: CmsSystemStatus = item.getSystemStatus()
}
`})}),`
`,c.jsx(t.h4,{id:`activate`,children:c.jsx(t.code,{children:`activate`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.active`}),` в локальном снимке через `,c.jsx(t.code,{children:`setData()`}),`. Вызовите `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` или `,c.jsx(t.code,{children:`create()`}),` для сохранения изменения в БД.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.activate().save()
`})}),`
`,c.jsx(t.h4,{id:`block`,children:c.jsx(t.code,{children:`block`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.blocked`}),` в локальном снимке через `,c.jsx(t.code,{children:`setData()`}),`. Вызовите `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` или `,c.jsx(t.code,{children:`create()`}),` для сохранения изменения в БД.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.setData({ name: 'Suspended Account' }).block().save()
`})}),`
`,c.jsx(t.h4,{id:`softdelete`,children:c.jsx(t.code,{children:`softDelete`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),` в локальном снимке через `,c.jsx(t.code,{children:`setData()`}),`. Вызовите `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` или `,c.jsx(t.code,{children:`create()`}),` для сохранения изменения в БД.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.softDelete().update()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки-валидации`,children:`Защищённые хуки валидации`}),`
`,c.jsx(t.h4,{id:`issystemstatus`,children:c.jsx(t.code,{children:`isSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, принадлежит ли произвольное значение перечислению `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),` или `,c.jsx(t.code,{children:`'deleted'`}),`). Работает как TypeScript type guard.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — проверяемое значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(t.code,{children:`true`}),`, если значение является допустимым системным статусом, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus сужен до CmsSystemStatus
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` валидатором `,c.jsx(t.code,{children:`systemStatus`}),`, сохраняющим валидные значения `,c.jsx(t.code,{children:`CmsSystemStatus`}),` и подставляющим `,c.jsx(t.code,{children:`CmsSystemStatus.active`}),` при явной передаче недопустимого значения.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок для создания записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  name: 'New Record',
  systemStatus: 'invalid' as CmsSystemStatus
})
// values.systemStatus === CmsSystemStatus.active
`})}),`
`,c.jsx(t.h4,{id:`getupdatevalidators`,children:c.jsx(t.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getUpdateValidators()`}),` валидатором `,c.jsx(t.code,{children:`systemStatus`}),`, сохраняющим валидные значения `,c.jsx(t.code,{children:`CmsSystemStatus`}),` и возвращающим `,c.jsx(t.code,{children:`undefined`}),` (исключая колонку) при передаче недопустимого значения.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок для обновления записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildUpdateValues({
  systemStatus: 'invalid' as CmsSystemStatus
})
// values === {} (невалидный статус исключён, updatedAt не добавлен)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmssystemstatus`,children:`CmsSystemStatus`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.active = 'active'`}),` — активный статус записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.blocked = 'blocked'`}),` — заблокированный статус записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.deleted = 'deleted'`}),` — мягко удалённый статус записи.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbitemdata`,children:`CmsDbItemData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — первичный идентификатор записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: CmsSystemStatus`}),` — системный статус записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: Date`}),` — дата создания записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt: Date`}),` — дата последнего обновления записи.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы, внедрение `,c.jsx(t.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг и CRUD-операции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(t.code,{children:`createdAt`}),` и `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(t.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};