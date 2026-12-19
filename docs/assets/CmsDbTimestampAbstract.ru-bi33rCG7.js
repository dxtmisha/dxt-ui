import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbTimestampAbstract - Управление временными метками (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbtimestampabstract`,children:`Класс CmsDbTimestampAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, ...>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он добавляет геттеры временных меток `,c.jsx(n.code,{children:`createdAt`}),` и `,c.jsx(n.code,{children:`updatedAt`}),`, сужение их типов, защиту от ручной перезаписи и автоматическое заполнение при создании и обновлении записей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типобезопасные геттеры временных меток`}),` — предоставляет `,c.jsx(n.code,{children:`getCreatedAt()`}),` и `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, автоматически сужая оба возвращаемых типа до `,c.jsx(n.code,{children:`Date`}),` внутри проверок `,c.jsx(n.code,{children:`if (item.hasId())`}),` через `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от подмены меток`}),` — добавляет `,c.jsx(n.code,{children:`'createdAt'`}),` и `,c.jsx(n.code,{children:`'updatedAt'`}),` в `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),` (наследуется в `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`), не позволяя клиентскому payload или `,c.jsx(n.code,{children:`setData()`}),` вручную менять аудит-метки времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизированные метки при создании`}),` — `,c.jsx(n.code,{children:`processCreateValues()`}),` фиксирует единый экземпляр `,c.jsx(n.code,{children:`currentDate`}),`, благодаря чему `,c.jsx(n.code,{children:`createdAt`}),` и `,c.jsx(n.code,{children:`updatedAt`}),` совпадают до миллисекунды, и не добавляет метки при пустом payload (`,c.jsx(n.code,{children:`!hasKeys(processedValues)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Защита от пустого `,c.jsx(n.code,{children:`UPDATE`})]}),` — `,c.jsx(n.code,{children:`processUpdateValues()`}),` добавляет `,c.jsx(n.code,{children:`updatedAt`}),` только если в обновляемом payload есть хотя бы одно валидное поле (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`), предотвращая ложные SQL-запросы `,c.jsx(n.code,{children:`UPDATE`}),` при пустых или отклонённых валидаторами изменениях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Адаптация к схеме таблицы`}),` — проверяет наличие колонок через `,c.jsx(n.code,{children:`this.hasColumn('createdAt')`}),` и `,c.jsx(n.code,{children:`this.hasColumn('updatedAt')`}),`, корректно работая с таблицами, содержащими только одну или ни одной из колонок.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-геттеры`,children:`Публичные геттеры`}),`
`,c.jsx(n.h4,{id:`getcreatedat`,children:c.jsx(n.code,{children:`getCreatedAt`})}),`
`,c.jsxs(n.p,{children:[`Возвращает дату создания записи из локального снимка данных. Сужается до `,c.jsx(n.code,{children:`Date`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Date | undefined`}),` — дата создания или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const createdAt: Date = item.getCreatedAt()
}
`})}),`
`,c.jsx(n.h4,{id:`getupdatedat`,children:c.jsx(n.code,{children:`getUpdatedAt`})}),`
`,c.jsxs(n.p,{children:[`Возвращает дату последнего обновления записи из локального снимка данных. Сужается до `,c.jsx(n.code,{children:`Date`}),` при `,c.jsx(n.code,{children:`hasId() === true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Date | undefined`}),` — дата последнего обновления или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const updatedAt: Date = item.getUpdatedAt()
}
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки-временных-меток-и-конвейера`,children:`Защищённые хуки временных меток и конвейера`}),`
`,c.jsx(n.h4,{id:`getcreatedatvalue`,children:c.jsx(n.code,{children:`getCreatedAtValue`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`{ createdAt: date }`}),`, если в привязанной таблице определена колонка `,c.jsx(n.code,{children:`createdAt`}),` (`,c.jsx(n.code,{children:`this.hasColumn('createdAt')`}),`), иначе `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: Date = new Date()`}),` — целевая метка времени создания.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — частичный payload с `,c.jsx(n.code,{children:`createdAt`}),` или пустой объект.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const createdAtPatch = this.getCreatedAtValue(new Date())
`})}),`
`,c.jsx(n.h4,{id:`getupdatedatvalue`,children:c.jsx(n.code,{children:`getUpdatedAtValue`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`{ updatedAt: date }`}),`, если в привязанной таблице определена колонка `,c.jsx(n.code,{children:`updatedAt`}),` (`,c.jsx(n.code,{children:`this.hasColumn('updatedAt')`}),`), иначе `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: Date = new Date()`}),` — целевая метка времени обновления.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — частичный payload с `,c.jsx(n.code,{children:`updatedAt`}),` или пустой объект.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const updatedAtPatch = this.getUpdatedAtValue(new Date())
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(n.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Дополняет `,c.jsx(n.code,{children:`super.getForbiddenCreateColumns()`}),` колонками `,c.jsx(n.code,{children:`'createdAt'`}),` и `,c.jsx(n.code,{children:`'updatedAt'`}),`. Поскольку `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),` по умолчанию наследует `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`, обе колонки защищены при создании, обновлении и в `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — список запрещённых колонок (по умолчанию `,c.jsx(n.code,{children:`['id', 'createdAt', 'updatedAt']`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdOrigin'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`processcreatevalues`,children:c.jsx(n.code,{children:`processCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Выполняет постобработку провалидированных значений вставки, объединяя `,c.jsx(n.code,{children:`super.processCreateValues(values)`}),` с `,c.jsx(n.code,{children:`getCreatedAtValue(currentDate)`}),` и `,c.jsx(n.code,{children:`getUpdatedAtValue(currentDate)`}),` на базе одного экземпляра `,c.jsx(n.code,{children:`Date`}),`, только если `,c.jsx(n.code,{children:`super.processCreateValues(values)`}),` содержит хотя бы один собственный ключ (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`). Возвращает `,c.jsx(n.code,{children:`{}`}),`, если полей для вставки нет.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для вставки Drizzle.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговый payload вставки с совпадающими `,c.jsx(n.code,{children:`createdAt`}),` и `,c.jsx(n.code,{children:`updatedAt`}),` при их наличии в таблице, или `,c.jsx(n.code,{children:`{}`}),` при пустом наборе полей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const insertValues = item.buildCreateValues({ name: 'New Record' })
`})}),`
`,c.jsx(n.h4,{id:`processupdatevalues`,children:c.jsx(n.code,{children:`processUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Выполняет постобработку провалидированных значений обновления, добавляя `,c.jsx(n.code,{children:`getUpdatedAtValue()`}),` только при наличии колонки `,c.jsx(n.code,{children:`updatedAt`}),` в таблице и хотя бы одного собственного ключа в `,c.jsx(n.code,{children:`super.processUpdateValues(values)`}),` (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`). Возвращает `,c.jsx(n.code,{children:`{}`}),`, если обновляемых полей нет.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — провалидированные поля для обновления Drizzle.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — итоговый payload обновления с `,c.jsx(n.code,{children:`updatedAt`}),` или `,c.jsx(n.code,{children:`{}`}),` при пустом наборе полей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const updateValues = item.buildUpdateValues({ name: 'Renamed' })
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsdbtimestampdata`,children:`CmsDbTimestampData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — первичный идентификатор записи (наследуется от `,c.jsx(n.code,{children:`CmsDbIdData`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: Date`}),` — дата создания записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt: Date`}),` — дата последнего обновления записи.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — локальный снимок, dirty-трекинг и CRUD-операции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — добавляет геттеры `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`, сужение типов, защиту колонок и хуки постобработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — расширяет `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),` переходами жизненного цикла `,c.jsx(n.code,{children:`systemStatus`}),` (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};