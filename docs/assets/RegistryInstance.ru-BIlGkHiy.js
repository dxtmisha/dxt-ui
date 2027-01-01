import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/RegistryInstance - Экземпляр глобального реестра`}),`
`,c.jsx(n.h1,{id:`класс-registryinstance`,children:`Класс RegistryInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`RegistryInstance`}),` хранит и выполняет приоритизированные записи, сгруппированные по `,c.jsx(n.code,{children:`group`}),` и уникально идентифицируемые по `,c.jsx(n.code,{children:`id`}),`. Каждая запись может содержать произвольные данные `,c.jsx(n.code,{children:`data`}),`, необязательную функцию проверки активности `,c.jsx(n.code,{children:`isActive`}),` (по умолчанию `,c.jsx(n.code,{children:`true`}),`), числовой приоритет `,c.jsx(n.code,{children:`priority`}),` (по умолчанию `,c.jsx(n.code,{children:`500`}),`) и необязательную функцию выполнения `,c.jsx(n.code,{children:`execute`}),`, получающую `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Вы можете создавать отдельные экземпляры `,c.jsx(n.code,{children:`RegistryInstance`}),`, когда нужны изолированные реестры, или использовать статический фасад `,c.jsx(n.code,{children:`Registry`}),` для единого экземпляра на процесс.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Уникальные ID и группировка`}),` — поиск, выполнение и удаление записей по уникальному `,c.jsx(n.code,{children:`id`}),` или по `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сортировка по приоритету`}),` — записи сортируются по убыванию `,c.jsx(n.code,{children:`priority`}),` (чем выше значение, тем раньше); при равном приоритете сохраняется порядок добавления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая проверка активности`}),` — `,c.jsx(n.code,{children:`isActive(data)`}),` вычисляется при чтении и выполнении (если не передана, запись считается активной).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочка вызовов`}),` — методы изменения возвращают `,c.jsx(n.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для создания экземпляра вызовите `,c.jsx(n.code,{children:`new RegistryInstance(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items?: ReadonlyArray<RegistryItem<unknown, unknown>>`}),` — необязательный начальный список записей.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { RegistryInstance } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RegistryId): boolean`}),` — Проверяет, существует ли запись и активна ли она сейчас.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Проверяет наличие записи с указанным `,c.jsx(n.code,{children:`id`}),` (по умолчанию учитывает неактивные записи; `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Проверяет наличие хотя бы одной записи для `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Возвращает запись по `,c.jsx(n.code,{children:`id`}),` (по умолчанию только активную).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает записи группы, отсортированные по убыванию приоритета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает поверхностную копию записей, отсортированных по убыванию приоритета.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`регистрация-и-очистка`,children:`Регистрация и очистка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): this`}),` — Добавляет запись или заменяет существующую с тем же `,c.jsx(n.code,{children:`id`}),`, затем пересортирует список.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): this`}),` — Регистрирует функцию обратного вызова, вызываемую при каждом фактическом изменении (`,c.jsx(n.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); повторные ссылки игнорируются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): this`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this`}),` — Добавляет несколько однотипных или разнородных записей, заменяя совпадающие `,c.jsx(n.code,{children:`id`}),`, и выполняет сортировку один раз.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): this`}),` — Удаляет запись по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): this`}),` — Удаляет все записи группы `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): this`}),` — Отменяет регистрацию слушателя изменений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Удаляет все записи из реестра, сохраняя зарегистрированные слушатели изменений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Вызывает `,c.jsx(n.code,{children:`item.execute(item.data)`}),`, если запись существует, активна и содержит `,c.jsx(n.code,{children:`execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Вызывает `,c.jsx(n.code,{children:`item.execute(item.data)`}),` для всех активных исполняемых записей группы `,c.jsx(n.code,{children:`group`}),` в порядке убывания приоритета и возвращает массив результатов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`registryitem`,children:`RegistryItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: RegistryId`}),` — обязательный уникальный идентификатор записи (`,c.jsx(n.code,{children:`string`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: RegistryGroup`}),` — обязательный идентификатор группы (`,c.jsx(n.code,{children:`string`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive?: (data?: Data) => boolean`}),` — необязательная функция проверки активности (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — необязательный числовой приоритет (по умолчанию `,c.jsx(n.code,{children:`500`}),`, выше — раньше).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Data`}),` — необязательные произвольные данные, передаваемые в `,c.jsx(n.code,{children:`isActive`}),` и `,c.jsx(n.code,{children:`execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute?: (data?: Data) => Result`}),` — необязательная функция выполнения, получающая `,c.jsx(n.code,{children:`data`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};