import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbSystemStatusAbstract - Управление системным статусом (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbsystemstatusabstract`,children:`Класс CmsDbSystemStatusAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, ...>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет геттер `,c.jsx(n.code,{children:`systemStatus`}),`, сужение его типа, синхронные цепочечные методы смены статуса (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) и валидацию статуса при создании и обновлении записей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типобезопасный геттер статуса`}),` — предоставляет `,c.jsx(n.code,{children:`getSystemStatus()`}),` и автоматически сужает возвращаемый тип до `,c.jsx(n.code,{children:`CmsSystemStatus`}),` внутри проверок `,c.jsx(n.code,{children:`if (item.hasId())`}),` через `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронные цепочечные переходы`}),` — `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),` и `,c.jsx(n.code,{children:`softDelete()`}),` обновляют `,c.jsx(n.code,{children:`systemStatus`}),` локально через `,c.jsx(n.code,{children:`setData()`}),` без скрытых запросов к БД, позволяя объединять несколько правок в один вызов `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` или `,c.jsx(n.code,{children:`create()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Проверка статуса без аллокаций (`,c.jsx(n.code,{children:`isSystemStatus`}),`)`]}),` — валидирует значения за `,c.jsx(n.code,{children:`O(1)`}),` по предвычисленному `,c.jsx(n.code,{children:`Set`}),` допустимых значений `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Валидация для `,c.jsx(n.code,{children:`create`}),` и `,c.jsx(n.code,{children:`update`})]}),` — нормализует недопустимые значения `,c.jsx(n.code,{children:`systemStatus`}),` в `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),` при создании и исключает недопустимые значения при обновлении (корректно работая в связке с защитой от пустого `,c.jsx(n.code,{children:`UPDATE`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-геттеры-и-сеттеры-статуса`,children:`Публичные геттеры и сеттеры статуса`}),`
`,c.jsx(n.h4,{id:`getsystemstatus`,children:c.jsx(n.code,{children:`getSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`systemStatus`}),` записи сущности из локального снимка данных. Сужается до `,c.jsx(n.code,{children:`CmsSystemStatus`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsSystemStatus | undefined`}),` — системный статус или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const status: CmsSystemStatus = item.getSystemStatus()
}
`})}),`
`,c.jsx(n.h4,{id:`activate`,children:c.jsx(n.code,{children:`activate`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.active`}),` в локальном снимке через `,c.jsx(n.code,{children:`setData()`}),`. Вызовите `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` или `,c.jsx(n.code,{children:`create()`}),` для сохранения изменения в БД.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.activate().save()
`})}),`
`,c.jsx(n.h4,{id:`block`,children:c.jsx(n.code,{children:`block`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.blocked`}),` в локальном снимке через `,c.jsx(n.code,{children:`setData()`}),`. Вызовите `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` или `,c.jsx(n.code,{children:`create()`}),` для сохранения изменения в БД.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.setData({ name: 'Suspended Account' }).block().save()
`})}),`
`,c.jsx(n.h4,{id:`softdelete`,children:c.jsx(n.code,{children:`softDelete`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),` в локальном снимке через `,c.jsx(n.code,{children:`setData()`}),`. Вызовите `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` или `,c.jsx(n.code,{children:`create()`}),` для сохранения изменения в БД.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр сущности для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.softDelete().update()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки-валидации`,children:`Защищённые хуки валидации`}),`
`,c.jsx(n.h4,{id:`issystemstatus`,children:c.jsx(n.code,{children:`isSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, принадлежит ли произвольное значение перечислению `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),` или `,c.jsx(n.code,{children:`'deleted'`}),`). Работает как TypeScript type guard.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — проверяемое значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(n.code,{children:`true`}),`, если значение является допустимым системным статусом, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus сужен до CmsSystemStatus
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` валидатором `,c.jsx(n.code,{children:`systemStatus`}),`, сохраняющим валидные значения `,c.jsx(n.code,{children:`CmsSystemStatus`}),` и подставляющим `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),` при явной передаче недопустимого значения.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок для создания записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  name: 'New Record',
  systemStatus: 'invalid' as CmsSystemStatus
})
// values.systemStatus === CmsSystemStatus.active
`})}),`
`,c.jsx(n.h4,{id:`getupdatevalidators`,children:c.jsx(n.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getUpdateValidators()`}),` валидатором `,c.jsx(n.code,{children:`systemStatus`}),`, сохраняющим валидные значения `,c.jsx(n.code,{children:`CmsSystemStatus`}),` и возвращающим `,c.jsx(n.code,{children:`undefined`}),` (исключая колонку) при передаче недопустимого значения.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — карта валидаторов колонок для обновления записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildUpdateValues({
  systemStatus: 'invalid' as CmsSystemStatus
})
// values === {} (невалидный статус исключён, updatedAt не добавлен)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmssystemstatus`,children:`CmsSystemStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.active = 'active'`}),` — активный статус записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.blocked = 'blocked'`}),` — заблокированный статус записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.deleted = 'deleted'`}),` — мягко удалённый статус записи.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbitemdata`,children:`CmsDbItemData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — первичный идентификатор записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: CmsSystemStatus`}),` — системный статус записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: Date`}),` — дата создания записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt: Date`}),` — дата последнего обновления записи.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — привязка таблицы, внедрение `,c.jsx(n.code,{children:`CmsDbInstance`}),` и обработка ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — фильтрация, валидация и постобработка payload по схеме таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг и CRUD-операции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — автоматическое управление `,c.jsx(n.code,{children:`createdAt`}),` и `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — геттер `,c.jsx(n.code,{children:`systemStatus`}),`, синхронные сеттеры (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) и валидация перечисления.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};