import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FrameAbstract - Управление кадрами анимации и жизненным циклом`}),`
`,c.jsx(t.h1,{id:`класс-frameabstract`,children:`Класс FrameAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FrameAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, предназначенный для планирования, коалесцирования и отмены вызовов `,c.jsx(t.code,{children:`requestAnimationFrame`}),` с автоматической очисткой при размонтировании компонента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Коалесцирование кадров`}),` — автоматически отменяет предыдущий ожидающий кадр при каждом вызове `,c.jsx(t.code,{children:`startFrame()`}),`, гарантируя выполнение только последнего колбэка при частых событиях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая очистка при размонтировании`}),` — реализует `,c.jsx(t.code,{children:`onUnmounted`}),` из `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` в виде привязанного стрелочного свойства для отмены ожидающего кадра при размонтировании.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность при рекурсивном вызове`}),` — сбрасывает `,c.jsx(t.code,{children:`frameId`}),` непосредственно перед вызовом колбэка, позволяя планировать следующий кадр изнутри самого колбэка без затирания нового `,c.jsx(t.code,{children:`frameId`}),` и лишней отмены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Корректная обработка нулевого ID`}),` — использует строгую проверку `,c.jsx(t.code,{children:`frameId !== undefined`}),`, исключая ошибки при возврате `,c.jsx(t.code,{children:`0`}),` из `,c.jsx(t.code,{children:`requestAnimationFrame`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — проверяет `,c.jsx(t.code,{children:`isDomRuntime()`}),` перед вызовом `,c.jsx(t.code,{children:`requestAnimationFrame`}),` и `,c.jsx(t.code,{children:`cancelAnimationFrame`}),`, исключая обращения к браузерным API при серверном рендеринге.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`override readonly onUnmounted: () => void`}),` — Привязанный обработчик жизненного цикла после размонтирования компонента, отменяющий ожидающий кадр через `,c.jsx(t.code,{children:`this.stopFrame()`}),`. Подклассы, переопределяющие `,c.jsx(t.code,{children:`onUnmounted`}),`, должны вызывать `,c.jsx(t.code,{children:`this.stopFrame()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`планирование-кадров`,children:`Планирование кадров`}),`
`,c.jsx(t.h4,{id:`startframe`,children:c.jsx(t.code,{children:`startFrame`})}),`
`,c.jsxs(t.p,{children:[`Планирует вызов кадра анимации, предварительно отменяя предыдущий ожидающий кадр. Безопасно пропускает выполнение при SSR, если `,c.jsx(t.code,{children:`isDomRuntime()`}),` возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: FrameRequestCallback`}),` — Функция, вызываемая на следующем кадре анимации и получающая временную метку `,c.jsx(t.code,{children:`DOMHighResTimeStamp`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class ScrollTracker extends FrameAbstract {
  scheduleMeasure(onMeasure: (timestamp: number) => void): void {
    this.startFrame((time) => {
      onMeasure(time)
    })
  }
}
`})}),`
`,c.jsx(t.h4,{id:`stopframe`,children:c.jsx(t.code,{children:`stopFrame`})}),`
`,c.jsxs(t.p,{children:[`Отменяет текущий ожидающий вызов кадра анимации через `,c.jsx(t.code,{children:`cancelAnimationFrame`}),` (при `,c.jsx(t.code,{children:`isDomRuntime() === true`}),`) и сбрасывает `,c.jsx(t.code,{children:`frameId`}),` в `,c.jsx(t.code,{children:`undefined`}),`. Безопасен для повторных вызовов при отсутствии активного кадра.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Отсутствуют`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class FieldMeasurement extends FrameAbstract {
  override readonly onUnmounted = (): void => {
    this.stopFrame()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`архитектура-и-наследование`,children:`Архитектура и наследование`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FrameAbstract`}),` предоставляет защищённое поле `,c.jsx(t.code,{children:`frameId?: number`}),` и напрямую интегрируется с оркестрацией жизненного цикла `,c.jsx(t.code,{children:`DesignLogicAbstract`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое освобождение`}),`: подклассы, не переопределяющие `,c.jsx(t.code,{children:`onUnmounted`}),` (например, `,c.jsx(t.code,{children:`ControlAbstract`}),`), автоматически наследуют `,c.jsx(t.code,{children:`FrameAbstract.onUnmounted`}),` для отмены кадров при размонтировании.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дополнительная очистка в подклассах`}),`: подклассы, переопределяющие `,c.jsx(t.code,{children:`onUnmounted`}),` для снятия слушателей или наблюдателей (например, `,c.jsx(t.code,{children:`FieldSize`}),`), обязаны вызывать `,c.jsx(t.code,{children:`this.stopFrame()`}),` внутри своего обработчика `,c.jsx(t.code,{children:`onUnmounted`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивные циклы кадров`}),`: поскольку `,c.jsx(t.code,{children:`frameId`}),` сбрасывается до вызова `,c.jsx(t.code,{children:`callback(time)`}),`, подклассы могут безопасно вызывать `,c.jsx(t.code,{children:`this.startFrame(...)`}),` внутри колбэка для поэтапного выравнивания раскладки.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};