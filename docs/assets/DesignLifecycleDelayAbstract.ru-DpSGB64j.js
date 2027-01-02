import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignLifecycleDelayAbstract`}),`
`,c.jsx(t.h1,{id:`класс-designlifecycledelayabstract`,children:`Класс DesignLifecycleDelayAbstract`}),`
`,c.jsxs(t.p,{children:[`Абстрактный базовый класс зависимостей жизненного цикла, расширяющий `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` управлением именованными таймерами `,c.jsx(t.code,{children:`setTimeout`}),`. Лениво хранит активные дескрипторы таймеров в `,c.jsx(t.code,{children:`Map`}),` по ключу (по умолчанию `,c.jsx(t.code,{children:`'default'`}),` для одиночного таймера), автоматически отменяет предыдущие таймеры с тем же ключом, удаляет дескриптор перед вызовом колбэка и очищает все ожидающие таймеры при размонтировании через `,c.jsx(t.code,{children:`stopAll()`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Наследует `,c.jsx(t.code,{children:`DesignLifecycleAbstract`})]}),` — сохраняет обработчики жизненного цикла (`,c.jsx(t.code,{children:`onMounted`}),`, `,c.jsx(t.code,{children:`onUnmounted`}),`), `,c.jsx(t.code,{children:`setScope()`}),`, наблюдатели, кадры анимации и ленивые хелперы событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ленивое хранение в `,c.jsx(t.code,{children:`Map`})]}),` — поле `,c.jsx(t.code,{children:`timeoutStops`}),` остаётся `,c.jsx(t.code,{children:`undefined`}),` до запуска таймера и сбрасывается в `,c.jsx(t.code,{children:`undefined`}),` после опустошения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка одиночного и именованных таймеров`}),` — использует ключ `,c.jsx(t.code,{children:`'default'`}),` по умолчанию или управляет несколькими независимыми таймерами по строковому идентификатору.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от наложения`}),` — повторный вызов `,c.jsx(t.code,{children:`startTimeout()`}),` с тем же ключом автоматически отменяет предыдущий таймер с этим ключом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоочистка при размонтировании`}),` — переопределяет `,c.jsx(t.code,{children:`stopAll()`}),` для очистки всех активных таймеров вместе с наблюдателями, кадрами анимации и событиями.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Наследуйте абстрактный класс; не создавайте его напрямую.`}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Подклассы запускают отложенные колбэки через `,c.jsx(t.code,{children:`startTimeout(callback, delay, name)`}),` и проверяют активность через `,c.jsx(t.code,{children:`hasTimeout(name)`}),`. Если `,c.jsx(t.code,{children:`name`}),` не передан, используется `,c.jsx(t.code,{children:`'default'`}),`. Вызов `,c.jsx(t.code,{children:`startTimeout()`}),` предварительно отменяет существующий таймер с тем же `,c.jsx(t.code,{children:`name`}),` перед планированием нового `,c.jsx(t.code,{children:`setTimeout`}),`. Непосредственно перед вызовом `,c.jsx(t.code,{children:`callback`}),` дескриптор удаляется из `,c.jsx(t.code,{children:`timeoutStops`}),`, поэтому рекурсивный или повторный вызов `,c.jsx(t.code,{children:`startTimeout()`}),` внутри колбэка работает корректно. Метод `,c.jsx(t.code,{children:`stopTimeout(...names)`}),` отменяет и удаляет указанные таймеры (или `,c.jsx(t.code,{children:`'default'`}),`, если аргументы не переданы), а `,c.jsx(t.code,{children:`stopTimeoutAll()`}),` очищает все активные таймеры. Поскольку `,c.jsx(t.code,{children:`DesignLifecycleDelayAbstract`}),` переопределяет `,c.jsx(t.code,{children:`stopAll()`}),`, `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` автоматически очищает все ожидающие таймеры при размонтировании.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

class DelayDependency extends DesignLifecycleDelayAbstract {
  startShow(callback: () => void): void {
    this.startTimeout(callback, 240, 'show')
  }

  startDefault(callback: () => void): void {
    this.startTimeout(callback, 500)
  }

  isDefaultActive(): boolean {
    return this.hasTimeout()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAll(): this`}),` — Останавливает и очищает все зарегистрированные наблюдатели, кадры анимации, экземпляры событий и ожидающие таймеры задержки (автоматически вызывается из `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopTimeout(...names: string[]): this`}),` — Останавливает и удаляет активные таймеры по одному или нескольким идентификаторам; если идентификаторы не переданы, останавливает таймер `,c.jsx(t.code,{children:`'default'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopTimeoutAll(): this`}),` — Немедленно останавливает и очищает все активные таймеры задержки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasTimeout(name?: string): boolean`}),` — Проверяет, активен ли в данный момент таймер с указанным идентификатором (по умолчанию `,c.jsx(t.code,{children:`'default'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeTimeout(name: string, timeoutId: ReturnType<typeof setTimeout>): void`}),` — Удаляет отслеживаемый дескриптор таймера из карты, если он совпадает с текущим, и сбрасывает карту в `,c.jsx(t.code,{children:`undefined`}),` при опустошении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startTimeout(callback: () => void, delay?: number, name?: string): this`}),` — Планирует вызов `,c.jsx(t.code,{children:`setTimeout`}),` под ключом `,c.jsx(t.code,{children:`name`}),` (по умолчанию `,c.jsx(t.code,{children:`'default'`}),`) с задержкой `,c.jsx(t.code,{children:`delay`}),` (по умолчанию `,c.jsx(t.code,{children:`0`}),`), отменяя предыдущий таймер с тем же ключом и удаляя дескриптор перед вызовом `,c.jsx(t.code,{children:`callback`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};