import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/StickyInclude - Помощник липкого позиционирования и прокрутки`}),`
`,c.jsx(n.h1,{id:`класс-stickyinclude`,children:`Класс StickyInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StickyInclude`}),` — это `,c.jsx(n.strong,{children:`класс логики жизненного цикла`}),` (наследующий `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`) в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, управляющий вертикальным липким позиционированием элемента (например, шапки таблицы) в пределах видимой области родительского контейнера. Класс автоматически находит прокручиваемых предков или использует пользовательский контейнер прокрутки, отслеживает изменение размеров элемента и родителя через `,c.jsx(n.code,{children:`EventItem`}),` и синхронизирует CSS-переменные и `,c.jsx(n.code,{children:`data`}),`-атрибуты во время скролла.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ленивый предикат активации (`,c.jsx(n.code,{children:`StickyInclude.is`}),`)`]}),` — статический предикат проверки `,c.jsx(n.code,{children:`stickyScrollBottom`}),` и развёрнутого `,c.jsx(n.code,{children:`stickyEnable`}),` (по умолчанию `,c.jsx(n.code,{children:`true`}),`), позволяющий оркестраторам `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (например, `,c.jsx(n.code,{children:`Table`}),`) откладывать создание экземпляра через `,c.jsx(n.code,{children:`conditions`}),` до фактического включения липкого режима.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Координируемый жизненный цикл (`,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`)`]}),` — конструктор выполняется без побочных эффектов; `,c.jsx(n.code,{children:`onMounted()`}),` регистрирует реактивные Vue watchers и запускает отслеживание через `,c.jsx(n.code,{children:`reset()`}),`, а `,c.jsx(n.code,{children:`onUnmounted()`}),` останавливает watchers, снимает слушатели прокрутки/размера, отменяет таймеры и очищает стили DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ограниченный расчёт смещения`}),` — вычисляет вертикальный отступ относительно основного контейнера прокрутки и границ родителя, ограничивая его диапазоном `,c.jsx(n.code,{children:`[0, parentHeight - elementHeight]`}),` и безопасно подставляя `,c.jsx(n.code,{children:`0`}),` для неконечных значений `,c.jsx(n.code,{children:`stickyTop`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск контейнеров прокрутки`}),` — автоматически обходит предков DOM с `,c.jsx(n.code,{children:`overflow`}),` / `,c.jsx(n.code,{children:`overflowY`}),` (`,c.jsx(n.code,{children:`auto`}),` или `,c.jsx(n.code,{children:`scroll`}),`) с резервным `,c.jsx(n.code,{children:`window`}),`, либо привязывается к переданному `,c.jsx(n.code,{children:`stickyScrollContainer`}),` (`,c.jsx(n.code,{children:`string | HTMLElement | Window`}),`) с опцией `,c.jsx(n.code,{children:`{ passive: true }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание изменения размеров`}),` — подключает управляемые слушатели `,c.jsx(n.code,{children:`EventItem`}),` с типом `,c.jsx(n.code,{children:`'resize'`}),` (`,c.jsx(n.code,{children:`ResizeObserver`}),`) для целевого элемента и родителя, поддерживая актуальность CSS-переменных позиции и высоты при изменении геометрии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дебаунс состояния активной прокрутки`}),` — устанавливает `,c.jsx(n.code,{children:`data-sticky="active"`}),` при смещении больше `,c.jsx(n.code,{children:`0`}),` и выставляет `,c.jsx(n.code,{children:`data-sticky-scroll="active"`}),` при `,c.jsx(n.code,{children:`scrollTop > element.offsetHeight`}),`, очищая его через `,c.jsx(n.code,{children:`64ms`}),` после остановки скролла без создания лишних таймеров ниже порога.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие реактивные свойства`}),` — принимает как readonly-объект свойств, так и геттер `,c.jsx(n.code,{children:`() => Readonly<StickyPropsInclude>`}),`, автоматически разворачивая `,c.jsx(n.code,{children:`Ref`}),` для `,c.jsx(n.code,{children:`stickyTop`}),` и `,c.jsx(n.code,{children:`stickyEnable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — защищает обращения к DOM и `,c.jsx(n.code,{children:`window`}),` через `,c.jsx(n.code,{children:`isDomRuntime()`}),` и `,c.jsx(n.code,{children:`isWindow()`}),`, гарантируя безопасное выполнение на сервере без `,c.jsx(n.code,{children:`ReferenceError`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация-и-статические-проверки`,children:`Инициализация и статические проверки`}),`
`,c.jsx(n.h4,{id:`stickyincludeis`,children:c.jsx(n.code,{children:`StickyInclude.is`})}),`
`,c.jsxs(n.p,{children:[`Статический предикат, проверяющий, включено ли липкое позиционирование для переданных свойств или функции-геттера (`,c.jsx(n.code,{children:`stickyScrollBottom`}),` истинен и развёрнутое значение `,c.jsx(n.code,{children:`stickyEnable`}),` не равно `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Необязательные свойства конфигурации липкого элемента или функция-геттер.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если отслеживание липкого позиционирования включено.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StickyInclude } from '@dxtmisha/constructor'

StickyInclude.is({ stickyScrollBottom: true }) // true
StickyInclude.is({ stickyScrollBottom: true, stickyEnable: false }) // false
StickyInclude.is(() => ({ stickyScrollBottom: true, stickyEnable: true })) // true
`})}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует контроллер `,c.jsx(n.code,{children:`StickyInclude`}),` с реактивными свойствами, помощником именования и ссылками на целевой и родительский элементы без подключения слушателей DOM и watchers.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Входные свойства конфигурации липкого элемента или функция-геттер.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования компонента для получения имён CSS-переменных (`,c.jsx(n.code,{children:`sticky-fix`}),`, `,c.jsx(n.code,{children:`sticky-height`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на целевой липкий элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на ограничивающий родительский элемент.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`StickyInclude`}),` — Инициализированный экземпляр контроллера липкого позиционирования.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`жизненный-цикл-и-позиционирование-при-прокрутке`,children:`Жизненный цикл и позиционирование при прокрутке`}),`
`,c.jsx(n.h4,{id:`updateposition`,children:c.jsx(n.code,{children:`updatePosition`})}),`
`,c.jsxs(n.p,{children:[`Вычисляет ограниченное верхнее смещение и обновляет CSS-переменные целевого элемента (`,c.jsx(n.code,{children:`--<prefix>-sys-sticky-fix`}),` и `,c.jsx(n.code,{children:`--<prefix>-sys-sticky-height`}),`), а также атрибут `,c.jsx(n.code,{children:`data-sticky="active"`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.updatePosition()
`})}),`
`,c.jsx(n.h4,{id:`onmounted`,children:c.jsx(n.code,{children:`onMounted`})}),`
`,c.jsxs(n.p,{children:[`Переопределяет `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Останавливает ранее зарегистрированные watchers, регистрирует реактивные наблюдатели за `,c.jsx(n.code,{children:`[element, parent, isEnabled, stickyScrollContainer]`}),` (с вызовом `,c.jsx(n.code,{children:`reset()`}),`) и `,c.jsx(n.code,{children:`stickyTop`}),` (с вызовом `,c.jsx(n.code,{children:`updatePosition()`}),` при активном состоянии) и запускает отслеживание через `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onMounted()
`})}),`
`,c.jsx(n.h4,{id:`onunmounted`,children:c.jsx(n.code,{children:`onUnmounted`})}),`
`,c.jsxs(n.p,{children:[`Переопределяет `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Останавливает все зарегистрированные Vue watchers (`,c.jsx(n.code,{children:`stopWatchers()`}),`), отключает все слушатели `,c.jsx(n.code,{children:`EventItem`}),` прокрутки и изменения размеров, отменяет активные таймеры и удаляет добавленные inline CSS-переменные и `,c.jsx(n.code,{children:`data`}),`-атрибуты (`,c.jsx(n.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onUnmounted()
`})}),`
`,c.jsx(n.h4,{id:`onscroll`,children:c.jsx(n.code,{children:`onScroll`})}),`
`,c.jsxs(n.p,{children:[`Пассивный обработчик события прокрутки. Вызывает `,c.jsx(n.code,{children:`updatePosition()`}),`, отменяет текущий таймер завершения прокрутки и устанавливает `,c.jsx(n.code,{children:`data-sticky-scroll="active"`}),` при `,c.jsx(n.code,{children:`scrollTop > element.offsetHeight`}),` с таймером очистки на `,c.jsx(n.code,{children:`64ms`}),` (либо сразу удаляет `,c.jsx(n.code,{children:`data-sticky-scroll`}),`, если порог не превышен).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onScroll()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-методы-расчёта-и-жизненного-цикла`,children:`Защищённые методы расчёта и жизненного цикла`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isEnabled(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если включён `,c.jsx(n.code,{children:`stickyScrollBottom`}),` и развёрнутое значение `,c.jsx(n.code,{children:`stickyEnable`}),` не равно `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClampedTop(): number | undefined`}),` — Вычисляет верхний отступ в диапазоне `,c.jsx(n.code,{children:`[0, parentRect.height - element.offsetHeight]`}),` с учётом основного контейнера прокрутки и конечного значения `,c.jsx(n.code,{children:`stickyTop`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCustomProperty(): string`}),` — Возвращает имя CSS-переменной верхнего смещения через `,c.jsx(n.code,{children:`this.naming.getStyle('sticky-fix')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCustomPropertyHeight(): string`}),` — Возвращает имя CSS-переменной высоты элемента через `,c.jsx(n.code,{children:`this.naming.getStyle('sticky-height')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDatasetProperty(): string`}),` — Возвращает ключ `,c.jsx(n.code,{children:`dataset`}),` `,c.jsx(n.code,{children:`'sticky'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDatasetScrollProperty(): string`}),` — Возвращает ключ `,c.jsx(n.code,{children:`dataset`}),` `,c.jsx(n.code,{children:`'stickyScroll'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getProps(): Readonly<StickyPropsInclude>`}),` — Возвращает актуальный объект свойств через `,c.jsx(n.code,{children:`executeFunction(this.props)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getScrollContainer(): (HTMLElement | Window)[]`}),` — Находит всех вертикально прокручиваемых предков (`,c.jsx(n.code,{children:`overflow`}),` / `,c.jsx(n.code,{children:`overflowY`}),` равно `,c.jsx(n.code,{children:`'auto'`}),` или `,c.jsx(n.code,{children:`'scroll'`}),`) и добавляет `,c.jsx(n.code,{children:`window`}),` под защитой `,c.jsx(n.code,{children:`isDomRuntime()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getScrollTop(): number`}),` — Возвращает текущую вертикальную прокрутку основного контейнера (`,c.jsx(n.code,{children:`window.scrollY || document.documentElement.scrollTop`}),` либо `,c.jsx(n.code,{children:`container.scrollTop`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected removeDatasetScroll(element?: HTMLElement): void`}),` — Удаляет атрибут активной прокрутки `,c.jsx(n.code,{children:`dataset`}),` с указанного или отслеживаемого элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected reset(): void`}),` — Вызывает `,c.jsx(n.code,{children:`stop()`}),`, а затем `,c.jsx(n.code,{children:`start()`}),` для чистого перезапуска слушателей и пересчёта стилей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventResizeElement(): this`}),` — Запускает `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` на `,c.jsx(n.code,{children:`this.element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventResizeParent(): this`}),` — Запускает `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` на `,c.jsx(n.code,{children:`this.parent.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventScroll(): this`}),` — Подключает пассивные слушатели `,c.jsx(n.code,{children:`'scroll'`}),` через `,c.jsx(n.code,{children:`EventItem`}),` ко всем контейнерам в `,c.jsx(n.code,{children:`this.scrollContainer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initScrollContainer(): this`}),` — Определяет пользовательский контейнер `,c.jsx(n.code,{children:`stickyScrollContainer`}),` через `,c.jsx(n.code,{children:`getElementOrWindow`}),` либо использует `,c.jsx(n.code,{children:`getScrollContainer()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected start(): void`}),` — Запускает отслеживание прокрутки/размера и выполняет первичный расчёт позиции при активном состоянии и наличии обоих DOM-элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stop(): void`}),` — Останавливает все слушатели прокрутки и изменения размера, сбрасывает `,c.jsx(n.code,{children:`scrollTimeout`}),`, удаляет CSS-переменные и `,c.jsx(n.code,{children:`data`}),`-атрибуты и очищает `,c.jsx(n.code,{children:`activeElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stopWatchers(): void`}),` — Останавливает и очищает все зарегистрированные `,c.jsx(n.code,{children:`WatchStopHandle`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`определение-контейнера-прокрутки`,children:`Определение контейнера прокрутки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isPage(target?: HTMLElement | Window): boolean`}),` — Проверяет, прокручивает ли цель саму страницу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getScrollport(element?: HTMLElement): HTMLElement | Window`}),` — Возвращает блок, к которому привязано CSS sticky-позиционирование элемента, пропуская блоки с `,c.jsx(n.code,{children:`overflow-y: clip`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`stickyscrollbottompropsinclude`,children:`StickyScrollBottomPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyScrollBottom?: boolean`}),` — Включает нижний прилипающий скроллбар и режим липкого позиционирования.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`stickypropsinclude`,children:`StickyPropsInclude`}),`
`,c.jsxs(n.p,{children:[`Расширяет `,c.jsx(n.code,{children:`StickyScrollBottomPropsInclude`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyTop?: number | RefOrNormal<number>`}),` — Верхний отступ в пикселях от видимой верхней границы контейнера прокрутки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyScrollContainer?: string | HTMLElement | Window`}),` — Пользовательский CSS-селектор, `,c.jsx(n.code,{children:`HTMLElement`}),` или `,c.jsx(n.code,{children:`Window`}),` контейнера прокрутки. По умолчанию используются прокручиваемые предки и `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyEnable?: boolean | RefOrNormal<boolean>`}),` — Включает или отключает активное отслеживание (по умолчанию `,c.jsx(n.code,{children:`true`}),` при активном `,c.jsx(n.code,{children:`stickyScrollBottom`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};