import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/EffectScopeGlobal - Глобальная реактивная область`}),`
`,c.jsx(t.h1,{id:`класс-effectscopeglobal`,children:`Класс EffectScopeGlobal`}),`
`,c.jsxs(t.p,{children:[`Статическая точка входа для эффектов в лениво созданной отсоединённой области Vue. Область кэшируется через `,c.jsx(t.code,{children:`ServerStorage`}),`; при SSR её владелец определяется инициализированным контекстом запроса.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая область`}),` — создаётся при первом `,c.jsx(t.code,{children:`run()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отдельный срок жизни`}),` — остановка области компонента не останавливает эти эффекты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение результата`}),` — результат и ошибки обработчика передаются вызывающему коду.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Перед SSR инициализируйте `,c.jsx(t.code,{children:`ServerStorage`}),` контекстом текущего запроса. Класс не предоставляет метода остановки; при необходимости отдельной очистки возвращайте из обработчика соответствующие функции. Асинхронная работа после `,c.jsx(t.code,{children:`await`}),` не включается в область автоматически.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EffectScopeGlobal } from '@dxtmisha/functional'
import { ref, watch } from 'vue'

const source = /*#__PURE__*/ ref(0)
const observed = /*#__PURE__*/ ref(0)
const stop = /*#__PURE__*/ EffectScopeGlobal.run(() => watch(source, value => {
  observed.value = value
}))
stop?.()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`выполнение-эффектов`,children:`Выполнение эффектов`}),`
`,c.jsx(t.h4,{id:`run`,children:c.jsx(t.code,{children:`run`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`run<T>(fn: () => T): T | undefined`})}),`
`,c.jsx(t.p,{children:`Синхронно выполняет обработчик в кэшированной отсоединённой области эффектов и возвращает результат.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fn: () => T`}),` — Обработчик для выполнения в отсоединённой области.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T | undefined`}),` — Результат обработчика либо undefined для неактивной сохранённой области.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ EffectScopeGlobal.run(() => 0)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};