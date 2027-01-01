import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/RegistryRef - Реактивный глобальный реестр`}),`
`,c.jsx(n.h1,{id:`класс-registryref`,children:`Класс RegistryRef`}),`
`,c.jsxs(n.p,{children:[`Статический реактивный фасад над глобальным реестром `,c.jsx(n.code,{children:`Registry`}),` из `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. Подписывается один раз на `,c.jsx(n.code,{children:`Registry.addCallback(...)`}),` через общий счётчик версии, поэтому все возвращаемые `,c.jsx(n.code,{children:`ComputedRef`}),` автоматически обновляются при любых изменениях реестра без утечек слушателей на каждый SSR-запрос.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая реактивность`}),` — любое `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`removeByGroup`}),` или `,c.jsx(n.code,{children:`reset`}),` в `,c.jsx(n.code,{children:`Registry`}),` (или `,c.jsx(n.code,{children:`RegistryRef`}),`) обновляет зависимые `,c.jsx(n.code,{children:`computed`}),` и `,c.jsx(n.code,{children:`watch`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивные аргументы`}),` — `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`group`}),` и `,c.jsx(n.code,{children:`includeInactive`}),` принимают как обычные значения, так и Vue-ссылки (`,c.jsx(n.code,{children:`RefOrNormal`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая подписка`}),` — одна подписка на весь процесс, совпадающая с жизненным циклом `,c.jsx(n.code,{children:`Registry`}),` в SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Без вложенных `,c.jsx(n.code,{children:`computed()`})]}),` — внутри существующего `,c.jsx(n.code,{children:`computed()`}),` или `,c.jsx(n.code,{children:`watch()`}),` можно читать `,c.jsx(n.code,{children:`RegistryRef.getVersion().value`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Registry, RegistryRef } from '@dxtmisha/functional'

const theme = RegistryRef.get<{ mode: string }>('theme')
const settings = RegistryRef.getByGroup('settings')

Registry.add({
  id: 'theme',
  group: 'settings',
  data: { mode: 'dark' }
})

theme.value?.data?.mode // 'dark'
settings.value.length // 1
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`реактивное-чтение`,children:`Реактивное чтение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RefOrNormal<RegistryId>): ComputedRef<boolean>`}),` — Возвращает вычисляемый флаг активности записи по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Возвращает вычисляемый флаг наличия записи (по умолчанию `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Возвращает вычисляемый флаг наличия записей группы `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result> | undefined>`}),` — Возвращает вычисляемую запись по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Возвращает вычисляемый список записей группы `,c.jsx(n.code,{children:`group`}),`, отсортированных по убыванию приоритета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Возвращает вычисляемую поверхностную копию записей, отсортированных по убыванию приоритета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVersion(): Readonly<ShallowRef<number>>`}),` — Возвращает общий счётчик изменений только для чтения.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`регистрация-очистка-и-выполнение`,children:`Регистрация, очистка и выполнение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Добавляет или заменяет запись в `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Регистрирует слушатель изменений в `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Добавляет несколько однотипных или разнородных записей в `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): void`}),` — Удаляет запись по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Удаляет все записи группы `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Отменяет регистрацию слушателя изменений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Удаляет все записи из `,c.jsx(n.code,{children:`Registry`}),`, сохраняя зарегистрированные слушатели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Выполняет активную запись по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Выполняет все активные записи группы `,c.jsx(n.code,{children:`group`}),` в порядке убывания приоритета.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};