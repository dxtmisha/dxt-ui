import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbTimestampAbstract - Управление временными метками (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbtimestampabstract`,children:`Класс CmsDbTimestampAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, ...>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет геттеры временных меток `,c.jsx(t.code,{children:`createdAt`}),` и `,c.jsx(t.code,{children:`updatedAt`}),`, сужение их типов, защиту от ручной перезаписи и автоматическое заполнение при создании и обновлении записей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типобезопасные геттеры временных меток`}),` — предоставляет `,c.jsx(t.code,{children:`getCreatedAt()`}),` и `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, автоматически сужая оба возвращаемых типа до `,c.jsx(t.code,{children:`Date`}),` внутри проверок `,c.jsx(t.code,{children:`if (item.hasId())`}),` через `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от подмены меток`}),` — добавляет `,c.jsx(t.code,{children:`'createdAt'`}),` и `,c.jsx(t.code,{children:`'updatedAt'`}),` в `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),` (наследуется в `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`), не позволяя клиентскому payload или `,c.jsx(t.code,{children:`setData()`}),` вручную менять аудит-метки времени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизированные метки при создании`}),` — `,c.jsx(t.code,{children:`processCreateValues()`}),` фиксирует единый экземпляр `,c.jsx(t.code,{children:`currentDate`}),`, благодаря чему `,c.jsx(t.code,{children:`createdAt`}),` и `,c.jsx(t.code,{children:`updatedAt`}),` совпадают до миллисекунды, и не добавляет метки при пустом payload (`,c.jsx(t.code,{children:`!hasKeys(processedValues)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Защита от пустого `,c.jsx(t.code,{children:`UPDATE`})]}),` — `,c.jsx(t.code,{children:`processUpdateValues()`}),` добавляет `,c.jsx(t.code,{children:`updatedAt`}),` только если в обновляемом payload есть хотя бы одно валидное поле (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`), предотвращая ложные SQL-запросы `,c.jsx(t.code,{children:`UPDATE`}),` при пустых или отклонённых валидаторами изменениях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Адаптация к схеме таблицы`}),` — проверяет наличие колонок через `,c.jsx(t.code,{children:`this.hasColumn('createdAt')`}),` и `,c.jsx(t.code,{children:`this.hasColumn('updatedAt')`}),`, корректно работая с таблицами, содержащими только одну или ни одной из колонок.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-геттеры`,children:`Публичные геттеры`}),`
`,c.jsx(t.h4,{id:`getcreatedat`,children:c.jsx(t.code,{children:`getCreatedAt`})}),`
`,c.jsxs(t.p,{children:[`Возвращает дату создания записи из локального снимка данных. Сужается до `,c.jsx(t.code,{children:`Date`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Date | undefined`}),` — дата создания или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const createdAt: Date = item.getCreatedAt()
}
`})}),`
`,c.jsx(t.h4,{id:`getupdatedat`,children:c.jsx(t.code,{children:`getUpdatedAt`})}),`
`,c.jsxs(t.p,{children:[`Возвращает дату последнего обновления записи из локального снимка данных. Сужается до `,c.jsx(t.code,{children:`Date`}),` при `,c.jsx(t.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Date | undefined`}),` — дата последнего обновления или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const updatedAt: Date = item.getUpdatedAt()
}
`})}),`
`,c.jsx(t.h3,{id:`защищённые-хуки-временных-меток-и-конвейера`,children:`Защищённые хуки временных меток и конвейера`}),`
`,c.jsx(t.h4,{id:`getcreatedatvalue`,children:c.jsx(t.code,{children:`getCreatedAtValue`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`{ createdAt: date }`}),`, если в привязанной таблице определена колонка `,c.jsx(t.code,{children:`createdAt`}),` (`,c.jsx(t.code,{children:`this.hasColumn('createdAt')`}),`), иначе `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: Date = new Date()`}),` — целевая метка времени создания.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — частичный payload с `,c.jsx(t.code,{children:`createdAt`}),` или пустой объект.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const createdAtPatch = this.getCreatedAtValue(new Date())
`})}),`
`,c.jsx(t.h4,{id:`getupdatedatvalue`,children:c.jsx(t.code,{children:`getUpdatedAtValue`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`{ updatedAt: date }`}),`, если в привязанной таблице определена колонка `,c.jsx(t.code,{children:`updatedAt`}),` (`,c.jsx(t.code,{children:`this.hasColumn('updatedAt')`}),`), иначе `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: Date = new Date()`}),` — целевая метка времени обновления.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — частичный payload с `,c.jsx(t.code,{children:`updatedAt`}),` или пустой объект.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const updatedAtPatch = this.getUpdatedAtValue(new Date())
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(t.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Дополняет `,c.jsx(t.code,{children:`super.getForbiddenCreateColumns()`}),` колонками `,c.jsx(t.code,{children:`'createdAt'`}),` и `,c.jsx(t.code,{children:`'updatedAt'`}),`. Поскольку `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),` по умолчанию наследует `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`, обе колонки защищены при создании, обновлении и в `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — список запрещённых колонок (по умолчанию `,c.jsx(t.code,{children:`['id', 'createdAt', 'updatedAt']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdOrigin'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`processcreatevalues`,children:c.jsx(t.code,{children:`processCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Выполняет постобработку провалидированных значений вставки, объединяя `,c.jsx(t.code,{children:`super.processCreateValues(values)`}),` с `,c.jsx(t.code,{children:`getCreatedAtValue(currentDate)`}),` и `,c.jsx(t.code,{children:`getUpdatedAtValue(currentDate)`}),` на базе одного экземпляра `,c.jsx(t.code,{children:`Date`}),`, только если `,c.jsx(t.code,{children:`super.processCreateValues(values)`}),` содержит хотя бы один собственный ключ (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`). Возвращает `,c.jsx(t.code,{children:`{}`}),`, если полей для вставки нет.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для вставки Drizzle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговый payload вставки с совпадающими `,c.jsx(t.code,{children:`createdAt`}),` и `,c.jsx(t.code,{children:`updatedAt`}),` при их наличии в таблице, или `,c.jsx(t.code,{children:`{}`}),` при пустом наборе полей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const insertValues = item.buildCreateValues({ name: 'New Record' })
`})}),`
`,c.jsx(t.h4,{id:`processupdatevalues`,children:c.jsx(t.code,{children:`processUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Выполняет постобработку провалидированных значений обновления, добавляя `,c.jsx(t.code,{children:`getUpdatedAtValue()`}),` только при наличии колонки `,c.jsx(t.code,{children:`updatedAt`}),` в таблице и хотя бы одного собственного ключа в `,c.jsx(t.code,{children:`super.processUpdateValues(values)`}),` (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`). Возвращает `,c.jsx(t.code,{children:`{}`}),`, если обновляемых полей нет.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для обновления Drizzle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговый payload обновления с `,c.jsx(t.code,{children:`updatedAt`}),` или `,c.jsx(t.code,{children:`{}`}),` при пустом наборе полей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const updateValues = item.buildUpdateValues({ name: 'Renamed' })
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsdbtimestampdata`,children:`CmsDbTimestampData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — первичный идентификатор записи (наследуется от `,c.jsx(t.code,{children:`CmsDbIdData`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: Date`}),` — дата создания записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt: Date`}),` — дата последнего обновления записи.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг и CRUD-операции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — добавляет геттеры `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),`, сужение типов, защиту колонок и хуки постобработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — расширяет `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),` переходами жизненного цикла `,c.jsx(t.code,{children:`systemStatus`}),` (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};