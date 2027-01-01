import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Registry - Глобальный реестр (Static)`}),`
`,c.jsx(n.h1,{id:`класс-registry`,children:`Класс Registry`}),`
`,c.jsxs(n.p,{children:[`Статическая обёртка над единым глобальным экземпляром синглтона `,c.jsx(n.code,{children:`RegistryInstance`}),`. Хранит глобальные настройки приложения и исполняемые записи с уникальным `,c.jsx(n.code,{children:`id`}),` и группой `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Реестр `,c.jsx(n.strong,{children:`намеренно является общим для всего серверного процесса`}),` (включая SSR-запросы). Не храните в `,c.jsx(n.code,{children:`Registry`}),` данные конкретного пользователя или запроса — для изоляции используйте `,c.jsx(n.code,{children:`ServerStorage`}),` или отдельный экземпляр `,c.jsx(n.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsx(n.h2,{id:`связь-с-registryinstance`,children:`Связь с RegistryInstance`}),`
`,c.jsxs(n.p,{children:[`Все статические методы делегируют вызовы единому экземпляру `,c.jsx(n.code,{children:`Registry.getItem()`}),`, который лениво создаёт и возвращает `,c.jsx(n.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RegistryId): boolean`}),` — Проверяет, существует ли запись и активна ли она сейчас.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Проверяет наличие записи с указанным `,c.jsx(n.code,{children:`id`}),` (по умолчанию учитывает неактивные записи; `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Проверяет наличие хотя бы одной записи для `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Возвращает запись по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает записи группы `,c.jsx(n.code,{children:`group`}),`, отсортированные по убыванию приоритета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): RegistryInstance`}),` — Возвращает глобальный экземпляр синглтона `,c.jsx(n.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Возвращает поверхностную копию записей, отсортированных по убыванию приоритета.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`регистрация-и-очистка`,children:`Регистрация и очистка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Добавляет запись или заменяет существующую с тем же `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Регистрирует функцию обратного вызова, вызываемую при каждом фактическом изменении (`,c.jsx(n.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); повторные ссылки игнорируются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Добавляет несколько однотипных или разнородных записей, заменяя совпадающие `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): void`}),` — Удаляет запись по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Удаляет все записи группы `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Отменяет регистрацию слушателя изменений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Удаляет все записи из глобального реестра, сохраняя зарегистрированные слушатели изменений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Выполняет активную запись по `,c.jsx(n.code,{children:`id`}),`, передавая `,c.jsx(n.code,{children:`item.data`}),` в `,c.jsx(n.code,{children:`item.execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Выполняет все активные записи группы `,c.jsx(n.code,{children:`group`}),` в порядке убывания приоритета.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Registry } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};