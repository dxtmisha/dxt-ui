import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/EventRef - Реактивный менеджер событий`}),`
`,c.jsx(t.h1,{id:`класс-eventref`,children:`Класс EventRef`}),`
`,c.jsxs(t.p,{children:[`Реактивное расширение `,c.jsx(t.code,{children:`EventItem`}),` для событий DOM и окна. Отслеживает переданные в конструктор ссылки на цель и контрольный элемент; владеющая область эффектов Vue останавливает слушатели при завершении.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Смена цели`}),` — активные слушатели переносятся при изменении ссылки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Явный запуск`}),` — создание само по себе не включает прослушивание.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Унаследованное управление`}),` — цепочки вызовов, несколько типов событий и detail предоставляет `,c.jsx(t.code,{children:`EventItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( elementSelector?: RefOrNormal<ElementOrString<E> | undefined>, elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>, type: string | string[] = ['click'], listener?: EventListenerDetail<O, D>, options?: EventOptions, detail?: D )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelector?: RefOrNormal<ElementOrString<E> | undefined>`}),` — Целевой элемент либо селектор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>`}),` — Необязательный контрольный элемент либо селектор для проверки присутствия в DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | string[] = ['click']`}),` — Тип события либо массив; по умолчанию click.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener?: EventListenerDetail<O, D>`}),` — Обработчик события, получающий событие и сохранённый detail.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventOptions`}),` — Параметры настройки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: D`}),` — Пользовательские данные события.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Параметры типов: `,c.jsx(t.code,{children:`E`}),` — цель, `,c.jsx(t.code,{children:`O`}),` — событие, `,c.jsx(t.code,{children:`D`}),` — пользовательский detail. Ссылки принимают только входы цели и контрольного элемента конструктора; унаследованные сеттеры принимают обычные значения. Перенос слушателей выполняется после очередного обновления Vue. Вне области эффектов вызывайте `,c.jsx(t.code,{children:`stop()`}),` вручную. Удаление контрольного элемента проверяется при обработке события. `,c.jsx(t.code,{children:`resize`}),` использует `,c.jsx(t.code,{children:`ResizeObserver`}),`, `,c.jsx(t.code,{children:`scroll-sync`}),` — кадры анимации.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EventRef } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

const target = /*#__PURE__*/ ref<HTMLElement>()
const clicks = /*#__PURE__*/ ref(0)
const scope = /*#__PURE__*/ effectScope()
const listener = /*#__PURE__*/ scope.run(() => new EventRef(
  target, undefined, 'click', () => { clicks.value++ }
).start())
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление-слушателями-унаследовано`,children:`Управление слушателями (унаследовано)`}),`
`,c.jsx(t.h4,{id:`start`,children:c.jsx(t.code,{children:`start`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`start(): this`})}),`
`,c.jsx(t.p,{children:`Включает прослушивание; повторные вызовы не дублируют подписки.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.start()
`})}),`
`,c.jsx(t.h4,{id:`stop`,children:c.jsx(t.code,{children:`stop`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`stop(): this`})}),`
`,c.jsx(t.p,{children:`Удаляет активных слушателей и наблюдателей; допускает повторные вызовы.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.stop()
`})}),`
`,c.jsx(t.h4,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`toggle(activity: boolean): this`})}),`
`,c.jsx(t.p,{children:`Запускает или останавливает согласно логическому аргументу.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activity: boolean`}),` — Требуемое состояние прослушивания.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.toggle(false)
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`reset(): this`})}),`
`,c.jsx(t.p,{children:`Переподключает активного слушателя; неактивного оставляет остановленным.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.reset()
`})}),`
`,c.jsx(t.h3,{id:`состояние-и-настройки-унаследовано`,children:`Состояние и настройки (унаследовано)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — Сообщает, включено ли прослушивание.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Возвращает текущую разрешённую цель.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setElement(elementSelector?: ElementOrString<E>): this`}),` — Меняет цель и перезапускает активных слушателей.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC>): this`}),` — Меняет элемент проверки присутствия в DOM.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setType(type: string | string[]): this`}),` — Меняет типы событий и перезапускает активных слушателей.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setListener(listener: EventListenerDetail<O, D>): this`}),` — Заменяет обработчик.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOptions(options?: EventOptions): this`}),` — Заменяет опции с повторным подключением при активности.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setDetail(detail?: D): this`}),` — Заменяет detail, передаваемый вторым аргументом обработчика.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`отправка-событий-унаследовано`,children:`Отправка событий (унаследовано)`}),`
`,c.jsx(t.h4,{id:`dispatch`,children:c.jsx(t.code,{children:`dispatch`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`dispatch(detail: D | undefined = this.detail): this`})}),`
`,c.jsx(t.p,{children:`Отправляет CustomEvent для каждого настроенного типа. Переданный detail попадает в event.detail; второй аргумент обработчика остаётся сохранённым detail слушателя.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail: D | undefined = this.detail`}),` — Пользовательские данные события.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.dispatch({ source: 'manual' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};