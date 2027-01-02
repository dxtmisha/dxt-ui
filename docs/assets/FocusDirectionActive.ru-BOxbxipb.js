import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FocusDirectionActive - Менеджер активного потомка`}),`
`,c.jsx(t.h1,{id:`класс-focusdirectionactive`,children:`Класс FocusDirectionActive`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FocusDirectionActive`}),` — это `,c.jsx(t.strong,{children:`утилитарный класс состояния`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, используемый в `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` для управления текущим активным дочерним элементом, его активным CSS-классом, валидацией кэша и реактивным идентификатором `,c.jsx(t.code,{children:`aria-activedescendant`}),` внутри контейнера направленного фокуса.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкапсуляция активного состояния`}),` — отделяет кэширование DOM-элемента `,c.jsx(t.code,{children:`current`}),` и синхронизацию реактивного `,c.jsx(t.code,{children:`activeId`}),` от расчётов геометрии и обработки клавиатуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с WAI-ARIA`}),` — предоставляет геттер `,c.jsx(t.code,{children:`aria`}),` через `,c.jsx(t.code,{children:`AriaStaticInclude.activedescendant`}),`, возвращая `,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` при наличии ID или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая инвалидация кэша`}),` — обнаруживает отсоединённые (`,c.jsx(t.code,{children:`!isConnected`}),`) или перемещённые вне контейнера (`,c.jsx(t.code,{children:`!container?.contains(...)`}),`) элементы в `,c.jsx(t.code,{children:`get()`}),` и сбрасывает устаревшее состояние.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкое получение контейнера`}),` — принимает Vue `,c.jsx(t.code,{children:`Ref`}),`, прямой `,c.jsx(t.code,{children:`HTMLElement`}),`, функцию-геттер или геттер, возвращающий `,c.jsx(t.code,{children:`Ref`}),`, через `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` и `,c.jsx(t.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный режим без CSS-класса`}),` — защищает от `,c.jsx(t.code,{children:`DOMException`}),` при пустых значениях `,c.jsx(t.code,{children:`activeClass`}),` и `,c.jsx(t.code,{children:`selector`}),`, позволяя управлять только `,c.jsx(t.code,{children:`aria-activedescendant`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — не обращается к браузерным глобалам при инициализации и безопасно пропускает операции, если контейнер не определён (`,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует менеджер состояния активного потомка для контейнера направленного фокуса.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Ссылка, прямой элемент или геттер, возвращающий родительский элемент контейнера (либо `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS-селектор дочерних элементов, участвующих в навигации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS-селектор приоритетного элемента, получающего начальную активность по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Имя CSS-класса, назначаемого текущему активному элементу.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FocusDirectionActive<E>`}),` — Инициализированный экземпляр менеджера активного состояния.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(
  container,
  '.menu__item',
  '.menu__item--selected',
  'menu__item--focus'
)
`})}),`
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get aria(): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`AriaStaticInclude.activedescendant(this.activeId.value)`}),` (`,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` при наличии ID или `,c.jsx(t.code,{children:`{}`}),` в противном случае).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string | undefined`}),` — Возвращает реактивный ID текущего активного элемента или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-состоянием-и-выбором`,children:`Управление состоянием и выбором`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`get()`}),` возвращает валидный активный дочерний элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLElement | undefined`}),` — Проверяет актуальность кэша относительно контейнера и возвращает текущий активный элемент, выполняя поиск по `,c.jsx(t.code,{children:".${activeClass}"}),` при отсутствии кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Разрешает и возвращает родительский элемент контейнера из переданного `,c.jsx(t.code,{children:`Ref`}),`, прямого элемента или функции-геттера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(targetElement: HTMLElement): this`}),` — Очищает прежние активные классы, добавляет `,c.jsx(t.code,{children:`activeClass`}),` к `,c.jsx(t.code,{children:`targetElement`}),`, обновляет `,c.jsx(t.code,{children:`current`}),` и синхронизирует `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сбрасывает кэшированную ссылку `,c.jsx(t.code,{children:`current`}),` и `,c.jsx(t.code,{children:`id`}),` без изменения DOM-классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Вызывает `,c.jsx(t.code,{children:`reset()`}),` и удаляет `,c.jsx(t.code,{children:`activeClass`}),` со всех элементов внутри контейнера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDefault(): this`}),` — Инициализирует элемент по `,c.jsx(t.code,{children:`activeSelector`}),` (или первый элемент по `,c.jsx(t.code,{children:`selector`}),`), если активный элемент ещё не выбран.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionActive`}),` создаётся внутри `,c.jsx(t.code,{children:`FocusDirectionInclude`}),`, доступен через `,c.jsx(t.code,{children:`getActive()`}),` и формирует `,c.jsx(t.code,{children:`aria-activedescendant`}),` в геттере `,c.jsx(t.code,{children:`binds`}),` контейнера:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.item',
  '.item--selected',
  'item--focus',
  true
)

// Прямой доступ к менеджеру активного состояния:
focusDirection.getActive().id
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};