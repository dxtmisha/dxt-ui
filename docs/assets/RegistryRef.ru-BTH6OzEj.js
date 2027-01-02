import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/RegistryRef - Реактивный глобальный реестр`}),`
`,c.jsx(t.h1,{id:`класс-registryref`,children:`Класс RegistryRef`}),`
`,c.jsxs(t.p,{children:[`Статический реактивный фасад над глобальным реестром `,c.jsx(t.code,{children:`Registry`}),` из `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. Подписывается один раз на `,c.jsx(t.code,{children:`Registry.addCallback(...)`}),` через общий счётчик версии, поэтому все возвращаемые `,c.jsx(t.code,{children:`ComputedRef`}),` автоматически обновляются при любых изменениях реестра без утечек слушателей на каждый SSR-запрос.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая реактивность`}),` — любое `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`addList`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`removeByGroup`}),` или `,c.jsx(t.code,{children:`reset`}),` в `,c.jsx(t.code,{children:`Registry`}),` (или `,c.jsx(t.code,{children:`RegistryRef`}),`) обновляет зависимые `,c.jsx(t.code,{children:`computed`}),` и `,c.jsx(t.code,{children:`watch`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивные аргументы`}),` — `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`group`}),` и `,c.jsx(t.code,{children:`includeInactive`}),` принимают как обычные значения, так и Vue-ссылки (`,c.jsx(t.code,{children:`RefOrNormal`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая подписка`}),` — одна подписка на весь процесс, совпадающая с жизненным циклом `,c.jsx(t.code,{children:`Registry`}),` в SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Без вложенных `,c.jsx(t.code,{children:`computed()`})]}),` — внутри существующего `,c.jsx(t.code,{children:`computed()`}),` или `,c.jsx(t.code,{children:`watch()`}),` можно читать `,c.jsx(t.code,{children:`RegistryRef.getVersion().value`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Registry, RegistryRef } from '@dxtmisha/functional'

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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`реактивное-чтение`,children:`Реактивное чтение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RefOrNormal<RegistryId>): ComputedRef<boolean>`}),` — Возвращает вычисляемый флаг активности записи по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Возвращает вычисляемый флаг наличия записи (по умолчанию `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Возвращает вычисляемый флаг наличия записей группы `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result> | undefined>`}),` — Возвращает вычисляемую запись по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Возвращает вычисляемый список записей группы `,c.jsx(t.code,{children:`group`}),`, отсортированных по убыванию приоритета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Возвращает вычисляемую поверхностную копию записей, отсортированных по убыванию приоритета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVersion(): Readonly<ShallowRef<number>>`}),` — Возвращает общий счётчик изменений только для чтения.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`регистрация-очистка-и-выполнение`,children:`Регистрация, очистка и выполнение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Добавляет или заменяет запись в `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Регистрирует слушатель изменений в `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Добавляет несколько однотипных или разнородных записей в `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): void`}),` — Удаляет запись по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Удаляет все записи группы `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Отменяет регистрацию слушателя изменений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Удаляет все записи из `,c.jsx(t.code,{children:`Registry`}),`, сохраняя зарегистрированные слушатели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Выполняет активную запись по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Выполняет все активные записи группы `,c.jsx(t.code,{children:`group`}),` в порядке убывания приоритета.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};