import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/StickyInclude - Помощник липкого позиционирования и прокрутки`}),`
`,c.jsx(t.h1,{id:`класс-stickyinclude`,children:`Класс StickyInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StickyInclude`}),` — это `,c.jsx(t.strong,{children:`класс логики жизненного цикла`}),` (наследующий `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`) в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, управляющий вертикальным липким позиционированием элемента (например, шапки таблицы) в пределах видимой области родительского контейнера. Класс автоматически находит прокручиваемых предков или использует пользовательский контейнер прокрутки, отслеживает изменение размеров элемента и родителя через `,c.jsx(t.code,{children:`EventItem`}),` и синхронизирует CSS-переменные и `,c.jsx(t.code,{children:`data`}),`-атрибуты во время скролла.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ленивый предикат активации (`,c.jsx(t.code,{children:`StickyInclude.is`}),`)`]}),` — статический предикат проверки `,c.jsx(t.code,{children:`stickyScrollBottom`}),` и развёрнутого `,c.jsx(t.code,{children:`stickyEnable`}),` (по умолчанию `,c.jsx(t.code,{children:`true`}),`), позволяющий оркестраторам `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (например, `,c.jsx(t.code,{children:`Table`}),`) откладывать создание экземпляра через `,c.jsx(t.code,{children:`conditions`}),` до фактического включения липкого режима.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Координируемый жизненный цикл (`,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`)`]}),` — конструктор выполняется без побочных эффектов; `,c.jsx(t.code,{children:`onMounted()`}),` регистрирует реактивные Vue watchers и запускает отслеживание через `,c.jsx(t.code,{children:`reset()`}),`, а `,c.jsx(t.code,{children:`onUnmounted()`}),` останавливает watchers, снимает слушатели прокрутки/размера, отменяет таймеры и очищает стили DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ограниченный расчёт смещения`}),` — вычисляет вертикальный отступ относительно основного контейнера прокрутки и границ родителя, ограничивая его диапазоном `,c.jsx(t.code,{children:`[0, parentHeight - elementHeight]`}),` и безопасно подставляя `,c.jsx(t.code,{children:`0`}),` для неконечных значений `,c.jsx(t.code,{children:`stickyTop`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск контейнеров прокрутки`}),` — автоматически обходит предков DOM с `,c.jsx(t.code,{children:`overflow`}),` / `,c.jsx(t.code,{children:`overflowY`}),` (`,c.jsx(t.code,{children:`auto`}),` или `,c.jsx(t.code,{children:`scroll`}),`) с резервным `,c.jsx(t.code,{children:`window`}),`, либо привязывается к переданному `,c.jsx(t.code,{children:`stickyScrollContainer`}),` (`,c.jsx(t.code,{children:`string | HTMLElement | Window`}),`) с опцией `,c.jsx(t.code,{children:`{ passive: true }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отслеживание изменения размеров`}),` — подключает управляемые слушатели `,c.jsx(t.code,{children:`EventItem`}),` с типом `,c.jsx(t.code,{children:`'resize'`}),` (`,c.jsx(t.code,{children:`ResizeObserver`}),`) для целевого элемента и родителя, поддерживая актуальность CSS-переменных позиции и высоты при изменении геометрии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дебаунс состояния активной прокрутки`}),` — устанавливает `,c.jsx(t.code,{children:`data-sticky="active"`}),` при смещении больше `,c.jsx(t.code,{children:`0`}),` и выставляет `,c.jsx(t.code,{children:`data-sticky-scroll="active"`}),` при `,c.jsx(t.code,{children:`scrollTop > element.offsetHeight`}),`, очищая его через `,c.jsx(t.code,{children:`64ms`}),` после остановки скролла без создания лишних таймеров ниже порога.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие реактивные свойства`}),` — принимает как readonly-объект свойств, так и геттер `,c.jsx(t.code,{children:`() => Readonly<StickyPropsInclude>`}),`, автоматически разворачивая `,c.jsx(t.code,{children:`Ref`}),` для `,c.jsx(t.code,{children:`stickyTop`}),` и `,c.jsx(t.code,{children:`stickyEnable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — защищает обращения к DOM и `,c.jsx(t.code,{children:`window`}),` через `,c.jsx(t.code,{children:`isDomRuntime()`}),` и `,c.jsx(t.code,{children:`isWindow()`}),`, гарантируя безопасное выполнение на сервере без `,c.jsx(t.code,{children:`ReferenceError`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация-и-статические-проверки`,children:`Инициализация и статические проверки`}),`
`,c.jsx(t.h4,{id:`stickyincludeis`,children:c.jsx(t.code,{children:`StickyInclude.is`})}),`
`,c.jsxs(t.p,{children:[`Статический предикат, проверяющий, включено ли липкое позиционирование для переданных свойств или функции-геттера (`,c.jsx(t.code,{children:`stickyScrollBottom`}),` истинен и развёрнутое значение `,c.jsx(t.code,{children:`stickyEnable`}),` не равно `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Необязательные свойства конфигурации липкого элемента или функция-геттер.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если отслеживание липкого позиционирования включено.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StickyInclude } from '@dxtmisha/constructor'

StickyInclude.is({ stickyScrollBottom: true }) // true
StickyInclude.is({ stickyScrollBottom: true, stickyEnable: false }) // false
StickyInclude.is(() => ({ stickyScrollBottom: true, stickyEnable: true })) // true
`})}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует контроллер `,c.jsx(t.code,{children:`StickyInclude`}),` с реактивными свойствами, помощником именования и ссылками на целевой и родительский элементы без подключения слушателей DOM и watchers.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Входные свойства конфигурации липкого элемента или функция-геттер.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования компонента для получения имён CSS-переменных (`,c.jsx(t.code,{children:`sticky-fix`}),`, `,c.jsx(t.code,{children:`sticky-height`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на целевой липкий элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parent: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на ограничивающий родительский элемент.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`StickyInclude`}),` — Инициализированный экземпляр контроллера липкого позиционирования.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { StickyInclude } from '@dxtmisha/constructor'

const headerElement = ref<HTMLElement>()
const tableElement = ref<HTMLElement>()

const sticky = new StickyInclude(
  () => ({
    stickyScrollBottom: true,
    stickyEnable: true,
    stickyTop: 16
  }),
  new DesignName('d1.table'),
  headerElement,
  tableElement
)
`})}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-позиционирование-при-прокрутке`,children:`Жизненный цикл и позиционирование при прокрутке`}),`
`,c.jsx(t.h4,{id:`updateposition`,children:c.jsx(t.code,{children:`updatePosition`})}),`
`,c.jsxs(t.p,{children:[`Вычисляет ограниченное верхнее смещение и обновляет CSS-переменные целевого элемента (`,c.jsx(t.code,{children:`--<prefix>-sys-sticky-fix`}),` и `,c.jsx(t.code,{children:`--<prefix>-sys-sticky-height`}),`), а также атрибут `,c.jsx(t.code,{children:`data-sticky="active"`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.updatePosition()
`})}),`
`,c.jsx(t.h4,{id:`onmounted`,children:c.jsx(t.code,{children:`onMounted`})}),`
`,c.jsxs(t.p,{children:[`Переопределяет `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Останавливает ранее зарегистрированные watchers, регистрирует реактивные наблюдатели за `,c.jsx(t.code,{children:`[element, parent, isEnabled, stickyScrollContainer]`}),` (с вызовом `,c.jsx(t.code,{children:`reset()`}),`) и `,c.jsx(t.code,{children:`stickyTop`}),` (с вызовом `,c.jsx(t.code,{children:`updatePosition()`}),` при активном состоянии) и запускает отслеживание через `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onMounted()
`})}),`
`,c.jsx(t.h4,{id:`onunmounted`,children:c.jsx(t.code,{children:`onUnmounted`})}),`
`,c.jsxs(t.p,{children:[`Переопределяет `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Останавливает все зарегистрированные Vue watchers (`,c.jsx(t.code,{children:`stopWatchers()`}),`), отключает все слушатели `,c.jsx(t.code,{children:`EventItem`}),` прокрутки и изменения размеров, отменяет активные таймеры и удаляет добавленные inline CSS-переменные и `,c.jsx(t.code,{children:`data`}),`-атрибуты (`,c.jsx(t.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onUnmounted()
`})}),`
`,c.jsx(t.h4,{id:`onscroll`,children:c.jsx(t.code,{children:`onScroll`})}),`
`,c.jsxs(t.p,{children:[`Пассивный обработчик события прокрутки. Вызывает `,c.jsx(t.code,{children:`updatePosition()`}),`, отменяет текущий таймер завершения прокрутки и устанавливает `,c.jsx(t.code,{children:`data-sticky-scroll="active"`}),` при `,c.jsx(t.code,{children:`scrollTop > element.offsetHeight`}),` с таймером очистки на `,c.jsx(t.code,{children:`64ms`}),` (либо сразу удаляет `,c.jsx(t.code,{children:`data-sticky-scroll`}),`, если порог не превышен).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onScroll()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-методы-расчёта-и-жизненного-цикла`,children:`Защищённые методы расчёта и жизненного цикла`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isEnabled(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если включён `,c.jsx(t.code,{children:`stickyScrollBottom`}),` и развёрнутое значение `,c.jsx(t.code,{children:`stickyEnable`}),` не равно `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClampedTop(): number | undefined`}),` — Вычисляет верхний отступ в диапазоне `,c.jsx(t.code,{children:`[0, parentRect.height - element.offsetHeight]`}),` с учётом основного контейнера прокрутки и конечного значения `,c.jsx(t.code,{children:`stickyTop`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCustomProperty(): string`}),` — Возвращает имя CSS-переменной верхнего смещения через `,c.jsx(t.code,{children:`this.naming.getStyle('sticky-fix')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCustomPropertyHeight(): string`}),` — Возвращает имя CSS-переменной высоты элемента через `,c.jsx(t.code,{children:`this.naming.getStyle('sticky-height')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDatasetProperty(): string`}),` — Возвращает ключ `,c.jsx(t.code,{children:`dataset`}),` `,c.jsx(t.code,{children:`'sticky'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDatasetScrollProperty(): string`}),` — Возвращает ключ `,c.jsx(t.code,{children:`dataset`}),` `,c.jsx(t.code,{children:`'stickyScroll'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getProps(): Readonly<StickyPropsInclude>`}),` — Возвращает актуальный объект свойств через `,c.jsx(t.code,{children:`executeFunction(this.props)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getScrollContainer(): (HTMLElement | Window)[]`}),` — Находит всех вертикально прокручиваемых предков (`,c.jsx(t.code,{children:`overflow`}),` / `,c.jsx(t.code,{children:`overflowY`}),` равно `,c.jsx(t.code,{children:`'auto'`}),` или `,c.jsx(t.code,{children:`'scroll'`}),`) и добавляет `,c.jsx(t.code,{children:`window`}),` под защитой `,c.jsx(t.code,{children:`isDomRuntime()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getScrollTop(): number`}),` — Возвращает текущую вертикальную прокрутку основного контейнера (`,c.jsx(t.code,{children:`window.scrollY || document.documentElement.scrollTop`}),` либо `,c.jsx(t.code,{children:`container.scrollTop`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected removeDatasetScroll(element?: HTMLElement): void`}),` — Удаляет атрибут активной прокрутки `,c.jsx(t.code,{children:`dataset`}),` с указанного или отслеживаемого элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected reset(): void`}),` — Вызывает `,c.jsx(t.code,{children:`stop()`}),`, а затем `,c.jsx(t.code,{children:`start()`}),` для чистого перезапуска слушателей и пересчёта стилей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventResizeElement(): this`}),` — Запускает `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` на `,c.jsx(t.code,{children:`this.element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventResizeParent(): this`}),` — Запускает `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` на `,c.jsx(t.code,{children:`this.parent.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventScroll(): this`}),` — Подключает пассивные слушатели `,c.jsx(t.code,{children:`'scroll'`}),` через `,c.jsx(t.code,{children:`EventItem`}),` ко всем контейнерам в `,c.jsx(t.code,{children:`this.scrollContainer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initScrollContainer(): this`}),` — Определяет пользовательский контейнер `,c.jsx(t.code,{children:`stickyScrollContainer`}),` через `,c.jsx(t.code,{children:`getElementOrWindow`}),` либо использует `,c.jsx(t.code,{children:`getScrollContainer()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected start(): void`}),` — Запускает отслеживание прокрутки/размера и выполняет первичный расчёт позиции при активном состоянии и наличии обоих DOM-элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stop(): void`}),` — Останавливает все слушатели прокрутки и изменения размера, сбрасывает `,c.jsx(t.code,{children:`scrollTimeout`}),`, удаляет CSS-переменные и `,c.jsx(t.code,{children:`data`}),`-атрибуты и очищает `,c.jsx(t.code,{children:`activeElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stopWatchers(): void`}),` — Останавливает и очищает все зарегистрированные `,c.jsx(t.code,{children:`WatchStopHandle`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`определение-контейнера-прокрутки`,children:`Определение контейнера прокрутки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isPage(target?: HTMLElement | Window): boolean`}),` — Проверяет, прокручивает ли цель саму страницу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getScrollport(element?: HTMLElement): HTMLElement | Window`}),` — Возвращает блок, к которому привязано CSS sticky-позиционирование элемента, пропуская блоки с `,c.jsx(t.code,{children:`overflow-y: clip`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`stickyscrollbottompropsinclude`,children:`StickyScrollBottomPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyScrollBottom?: boolean`}),` — Включает нижний прилипающий скроллбар и режим липкого позиционирования.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`stickypropsinclude`,children:`StickyPropsInclude`}),`
`,c.jsxs(t.p,{children:[`Расширяет `,c.jsx(t.code,{children:`StickyScrollBottomPropsInclude`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyTop?: number | RefOrNormal<number>`}),` — Верхний отступ в пикселях от видимой верхней границы контейнера прокрутки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyScrollContainer?: string | HTMLElement | Window`}),` — Пользовательский CSS-селектор, `,c.jsx(t.code,{children:`HTMLElement`}),` или `,c.jsx(t.code,{children:`Window`}),` контейнера прокрутки. По умолчанию используются прокручиваемые предки и `,c.jsx(t.code,{children:`window`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyEnable?: boolean | RefOrNormal<boolean>`}),` — Включает или отключает активное отслеживание (по умолчанию `,c.jsx(t.code,{children:`true`}),` при активном `,c.jsx(t.code,{children:`stickyScrollBottom`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};