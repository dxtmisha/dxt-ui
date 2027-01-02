import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/RegistryInstance - Экземпляр глобального реестра`}),`
`,c.jsx(t.h1,{id:`класс-registryinstance`,children:`Класс RegistryInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`RegistryInstance`}),` хранит и выполняет приоритизированные записи, сгруппированные по `,c.jsx(t.code,{children:`group`}),` и уникально идентифицируемые по `,c.jsx(t.code,{children:`id`}),`. Каждая запись может содержать произвольные данные `,c.jsx(t.code,{children:`data`}),`, необязательную функцию проверки активности `,c.jsx(t.code,{children:`isActive`}),` (по умолчанию `,c.jsx(t.code,{children:`true`}),`), числовой приоритет `,c.jsx(t.code,{children:`priority`}),` (по умолчанию `,c.jsx(t.code,{children:`500`}),`) и необязательную функцию выполнения `,c.jsx(t.code,{children:`execute`}),`, получающую `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Вы можете создавать отдельные экземпляры `,c.jsx(t.code,{children:`RegistryInstance`}),`, когда нужны изолированные реестры, или использовать статический фасад `,c.jsx(t.code,{children:`Registry`}),` для единого экземпляра на процесс.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Уникальные ID и группировка`}),` — поиск, выполнение и удаление записей по уникальному `,c.jsx(t.code,{children:`id`}),` или по `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сортировка по приоритету`}),` — записи сортируются по убыванию `,c.jsx(t.code,{children:`priority`}),` (чем выше значение, тем раньше); при равном приоритете сохраняется порядок добавления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая проверка активности`}),` — `,c.jsx(t.code,{children:`isActive(data)`}),` вычисляется при чтении и выполнении (если не передана, запись считается активной).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочка вызовов`}),` — методы изменения возвращают `,c.jsx(t.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания экземпляра вызовите `,c.jsx(t.code,{children:`new RegistryInstance(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items?: ReadonlyArray<RegistryItem<unknown, unknown>>`}),` — необязательный начальный список записей.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { RegistryInstance } from '@dxtmisha/functional-basic'

const registry = new RegistryInstance([
  {
    id: 'feature-analytics',
    group: 'analytics',
    priority: 100,
    data: { provider: 'ga' },
    execute: data => console.log('Init:', data?.provider)
  }
])
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RegistryId): boolean`}),` — Проверяет, существует ли запись и активна ли она сейчас.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Проверяет наличие записи с указанным `,c.jsx(t.code,{children:`id`}),` (по умолчанию учитывает неактивные записи; `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Проверяет наличие хотя бы одной записи для `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Возвращает запись по `,c.jsx(t.code,{children:`id`}),` (по умолчанию только активную).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает записи группы, отсортированные по убыванию приоритета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает поверхностную копию записей, отсортированных по убыванию приоритета.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`регистрация-и-очистка`,children:`Регистрация и очистка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): this`}),` — Добавляет запись или заменяет существующую с тем же `,c.jsx(t.code,{children:`id`}),`, затем пересортирует список.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): this`}),` — Регистрирует функцию обратного вызова, вызываемую при каждом фактическом изменении (`,c.jsx(t.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); повторные ссылки игнорируются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): this`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this`}),` — Добавляет несколько однотипных или разнородных записей, заменяя совпадающие `,c.jsx(t.code,{children:`id`}),`, и выполняет сортировку один раз.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): this`}),` — Удаляет запись по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): this`}),` — Удаляет все записи группы `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): this`}),` — Отменяет регистрацию слушателя изменений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Удаляет все записи из реестра, сохраняя зарегистрированные слушатели изменений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Вызывает `,c.jsx(t.code,{children:`item.execute(item.data)`}),`, если запись существует, активна и содержит `,c.jsx(t.code,{children:`execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Вызывает `,c.jsx(t.code,{children:`item.execute(item.data)`}),` для всех активных исполняемых записей группы `,c.jsx(t.code,{children:`group`}),` в порядке убывания приоритета и возвращает массив результатов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`registryitem`,children:`RegistryItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: RegistryId`}),` — обязательный уникальный идентификатор записи (`,c.jsx(t.code,{children:`string`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: RegistryGroup`}),` — обязательный идентификатор группы (`,c.jsx(t.code,{children:`string`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive?: (data?: Data) => boolean`}),` — необязательная функция проверки активности (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — необязательный числовой приоритет (по умолчанию `,c.jsx(t.code,{children:`500`}),`, выше — раньше).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Data`}),` — необязательные произвольные данные, передаваемые в `,c.jsx(t.code,{children:`isActive`}),` и `,c.jsx(t.code,{children:`execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute?: (data?: Data) => Result`}),` — необязательная функция выполнения, получающая `,c.jsx(t.code,{children:`data`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};