import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/EventRef - Реактивный менеджер событий`}),`
`,c.jsx(n.h1,{id:`класс-eventref`,children:`Класс EventRef`}),`
`,c.jsxs(n.p,{children:[`Реактивное расширение `,c.jsx(n.code,{children:`EventItem`}),` для событий DOM и окна. Отслеживает переданные в конструктор ссылки на цель и контрольный элемент; владеющая область эффектов Vue останавливает слушатели при завершении.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Смена цели`}),` — активные слушатели переносятся при изменении ссылки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Явный запуск`}),` — создание само по себе не включает прослушивание.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унаследованное управление`}),` — цепочки вызовов, несколько типов событий и detail предоставляет `,c.jsx(n.code,{children:`EventItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( elementSelector?: RefOrNormal<ElementOrString<E> | undefined>, elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>, type: string | string[] = ['click'], listener?: EventListenerDetail<O, D>, options?: EventOptions, detail?: D )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelector?: RefOrNormal<ElementOrString<E> | undefined>`}),` — Целевой элемент либо селектор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>`}),` — Необязательный контрольный элемент либо селектор для проверки присутствия в DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | string[] = ['click']`}),` — Тип события либо массив; по умолчанию click.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: EventListenerDetail<O, D>`}),` — Обработчик события, получающий событие и сохранённый detail.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventOptions`}),` — Параметры настройки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: D`}),` — Пользовательские данные события.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Параметры типов: `,c.jsx(n.code,{children:`E`}),` — цель, `,c.jsx(n.code,{children:`O`}),` — событие, `,c.jsx(n.code,{children:`D`}),` — пользовательский detail. Ссылки принимают только входы цели и контрольного элемента конструктора; унаследованные сеттеры принимают обычные значения. Перенос слушателей выполняется после очередного обновления Vue. Вне области эффектов вызывайте `,c.jsx(n.code,{children:`stop()`}),` вручную. Удаление контрольного элемента проверяется при обработке события. `,c.jsx(n.code,{children:`resize`}),` использует `,c.jsx(n.code,{children:`ResizeObserver`}),`, `,c.jsx(n.code,{children:`scroll-sync`}),` — кадры анимации.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EventRef } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

const target = /*#__PURE__*/ ref<HTMLElement>()
const clicks = /*#__PURE__*/ ref(0)
const scope = /*#__PURE__*/ effectScope()
const listener = /*#__PURE__*/ scope.run(() => new EventRef(
  target, undefined, 'click', () => { clicks.value++ }
).start())
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление-слушателями-унаследовано`,children:`Управление слушателями (унаследовано)`}),`
`,c.jsx(n.h4,{id:`start`,children:c.jsx(n.code,{children:`start`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`start(): this`})}),`
`,c.jsx(n.p,{children:`Включает прослушивание; повторные вызовы не дублируют подписки.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.start()
`})}),`
`,c.jsx(n.h4,{id:`stop`,children:c.jsx(n.code,{children:`stop`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`stop(): this`})}),`
`,c.jsx(n.p,{children:`Удаляет активных слушателей и наблюдателей; допускает повторные вызовы.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.stop()
`})}),`
`,c.jsx(n.h4,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`toggle(activity: boolean): this`})}),`
`,c.jsx(n.p,{children:`Запускает или останавливает согласно логическому аргументу.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activity: boolean`}),` — Требуемое состояние прослушивания.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.toggle(false)
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`reset(): this`})}),`
`,c.jsx(n.p,{children:`Переподключает активного слушателя; неактивного оставляет остановленным.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.reset()
`})}),`
`,c.jsx(n.h3,{id:`состояние-и-настройки-унаследовано`,children:`Состояние и настройки (унаследовано)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Сообщает, включено ли прослушивание.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Возвращает текущую разрешённую цель.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setElement(elementSelector?: ElementOrString<E>): this`}),` — Меняет цель и перезапускает активных слушателей.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC>): this`}),` — Меняет элемент проверки присутствия в DOM.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setType(type: string | string[]): this`}),` — Меняет типы событий и перезапускает активных слушателей.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setListener(listener: EventListenerDetail<O, D>): this`}),` — Заменяет обработчик.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOptions(options?: EventOptions): this`}),` — Заменяет опции с повторным подключением при активности.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setDetail(detail?: D): this`}),` — Заменяет detail, передаваемый вторым аргументом обработчика.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`отправка-событий-унаследовано`,children:`Отправка событий (унаследовано)`}),`
`,c.jsx(n.h4,{id:`dispatch`,children:c.jsx(n.code,{children:`dispatch`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`dispatch(detail: D | undefined = this.detail): this`})}),`
`,c.jsx(n.p,{children:`Отправляет CustomEvent для каждого настроенного типа. Переданный detail попадает в event.detail; второй аргумент обработчика остаётся сохранённым detail слушателя.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail: D | undefined = this.detail`}),` — Пользовательские данные события.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр для цепочек вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.dispatch({ source: 'manual' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};