import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/EffectScopeGlobal - Глобальная реактивная область`}),`
`,c.jsx(n.h1,{id:`класс-effectscopeglobal`,children:`Класс EffectScopeGlobal`}),`
`,c.jsxs(n.p,{children:[`Статическая точка входа для эффектов в лениво созданной отсоединённой области Vue. Область кэшируется через `,c.jsx(n.code,{children:`ServerStorage`}),`; при SSR её владелец определяется инициализированным контекстом запроса.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая область`}),` — создаётся при первом `,c.jsx(n.code,{children:`run()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отдельный срок жизни`}),` — остановка области компонента не останавливает эти эффекты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение результата`}),` — результат и ошибки обработчика передаются вызывающему коду.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Перед SSR инициализируйте `,c.jsx(n.code,{children:`ServerStorage`}),` контекстом текущего запроса. Класс не предоставляет метода остановки; при необходимости отдельной очистки возвращайте из обработчика соответствующие функции. Асинхронная работа после `,c.jsx(n.code,{children:`await`}),` не включается в область автоматически.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EffectScopeGlobal } from '@dxtmisha/functional'
import { ref, watch } from 'vue'

const source = /*#__PURE__*/ ref(0)
const observed = /*#__PURE__*/ ref(0)
const stop = /*#__PURE__*/ EffectScopeGlobal.run(() => watch(source, value => {
  observed.value = value
}))
stop?.()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`выполнение-эффектов`,children:`Выполнение эффектов`}),`
`,c.jsx(n.h4,{id:`run`,children:c.jsx(n.code,{children:`run`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`run<T>(fn: () => T): T | undefined`})}),`
`,c.jsx(n.p,{children:`Синхронно выполняет обработчик в кэшированной отсоединённой области эффектов и возвращает результат.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fn: () => T`}),` — Обработчик для выполнения в отсоединённой области.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — Результат обработчика либо undefined для неактивной сохранённой области.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ EffectScopeGlobal.run(() => 0)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};