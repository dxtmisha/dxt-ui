import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Registry - Глобальный реестр (Static)`}),`
`,c.jsx(t.h1,{id:`класс-registry`,children:`Класс Registry`}),`
`,c.jsxs(t.p,{children:[`Статическая обёртка над единым глобальным экземпляром синглтона `,c.jsx(t.code,{children:`RegistryInstance`}),`. Хранит глобальные настройки приложения и исполняемые записи с уникальным `,c.jsx(t.code,{children:`id`}),` и группой `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Реестр `,c.jsx(t.strong,{children:`намеренно является общим для всего серверного процесса`}),` (включая SSR-запросы). Не храните в `,c.jsx(t.code,{children:`Registry`}),` данные конкретного пользователя или запроса — для изоляции используйте `,c.jsx(t.code,{children:`ServerStorage`}),` или отдельный экземпляр `,c.jsx(t.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`связь-с-registryinstance`,children:`Связь с RegistryInstance`}),`
`,c.jsxs(t.p,{children:[`Все статические методы делегируют вызовы единому экземпляру `,c.jsx(t.code,{children:`Registry.getItem()`}),`, который лениво создаёт и возвращает `,c.jsx(t.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RegistryId): boolean`}),` — Проверяет, существует ли запись и активна ли она сейчас.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Проверяет наличие записи с указанным `,c.jsx(t.code,{children:`id`}),` (по умолчанию учитывает неактивные записи; `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Проверяет наличие хотя бы одной записи для `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Возвращает запись по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает записи группы `,c.jsx(t.code,{children:`group`}),`, отсортированные по убыванию приоритета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): RegistryInstance`}),` — Возвращает глобальный экземпляр синглтона `,c.jsx(t.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает поверхностную копию записей, отсортированных по убыванию приоритета.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`регистрация-и-очистка`,children:`Регистрация и очистка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Добавляет запись или заменяет существующую с тем же `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Регистрирует функцию обратного вызова, вызываемую при каждом фактическом изменении (`,c.jsx(t.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); повторные ссылки игнорируются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Добавляет несколько однотипных или разнородных записей, заменяя совпадающие `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): void`}),` — Удаляет запись по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Удаляет все записи группы `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Отменяет регистрацию слушателя изменений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Удаляет все записи из глобального реестра, сохраняя зарегистрированные слушатели изменений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Выполняет активную запись по `,c.jsx(t.code,{children:`id`}),`, передавая `,c.jsx(t.code,{children:`item.data`}),` в `,c.jsx(t.code,{children:`item.execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Выполняет все активные записи группы `,c.jsx(t.code,{children:`group`}),` в порядке убывания приоритета.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Registry } from '@dxtmisha/functional-basic'

Registry.add({
  id: 'theme-default',
  group: 'settings',
  priority: 800,
  data: { mode: 'dark' },
  isActive: data => Boolean(data?.mode),
  execute: data => data?.mode
})

const mode = Registry.execute<string>('theme-default')
const settings = Registry.getByGroup('settings')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};