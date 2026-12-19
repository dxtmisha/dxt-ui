import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FocusDirectionActive - Менеджер активного потомка`}),`
`,c.jsx(n.h1,{id:`класс-focusdirectionactive`,children:`Класс FocusDirectionActive`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FocusDirectionActive`}),` — это `,c.jsx(n.strong,{children:`утилитарный класс состояния`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, используемый в `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` для управления текущим активным дочерним элементом, его активным CSS-классом, валидацией кэша и реактивным идентификатором `,c.jsx(n.code,{children:`aria-activedescendant`}),` внутри контейнера направленного фокуса.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкапсуляция активного состояния`}),` — отделяет кэширование DOM-элемента `,c.jsx(n.code,{children:`current`}),` и синхронизацию реактивного `,c.jsx(n.code,{children:`activeId`}),` от расчётов геометрии и обработки клавиатуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с WAI-ARIA`}),` — предоставляет геттер `,c.jsx(n.code,{children:`aria`}),` через `,c.jsx(n.code,{children:`AriaStaticInclude.activedescendant`}),`, возвращая `,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` при наличии ID или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая инвалидация кэша`}),` — обнаруживает отсоединённые (`,c.jsx(n.code,{children:`!isConnected`}),`) или перемещённые вне контейнера (`,c.jsx(n.code,{children:`!container?.contains(...)`}),`) элементы в `,c.jsx(n.code,{children:`get()`}),` и сбрасывает устаревшее состояние.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкое получение контейнера`}),` — принимает Vue `,c.jsx(n.code,{children:`Ref`}),`, прямой `,c.jsx(n.code,{children:`HTMLElement`}),`, функцию-геттер или геттер, возвращающий `,c.jsx(n.code,{children:`Ref`}),`, через `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` и `,c.jsx(n.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный режим без CSS-класса`}),` — защищает от `,c.jsx(n.code,{children:`DOMException`}),` при пустых значениях `,c.jsx(n.code,{children:`activeClass`}),` и `,c.jsx(n.code,{children:`selector`}),`, позволяя управлять только `,c.jsx(n.code,{children:`aria-activedescendant`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — не обращается к браузерным глобалам при инициализации и безопасно пропускает операции, если контейнер не определён (`,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует менеджер состояния активного потомка для контейнера направленного фокуса.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Ссылка, прямой элемент или геттер, возвращающий родительский элемент контейнера (либо `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS-селектор дочерних элементов, участвующих в навигации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS-селектор приоритетного элемента, получающего начальную активность по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Имя CSS-класса, назначаемого текущему активному элементу.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FocusDirectionActive<E>`}),` — Инициализированный экземпляр менеджера активного состояния.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(
  container,
  '.menu__item',
  '.menu__item--selected',
  'menu__item--focus'
)
`})}),`
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get aria(): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`AriaStaticInclude.activedescendant(this.activeId.value)`}),` (`,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` при наличии ID или `,c.jsx(n.code,{children:`{}`}),` в противном случае).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string | undefined`}),` — Возвращает реактивный ID текущего активного элемента или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-состоянием-и-выбором`,children:`Управление состоянием и выбором`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`get()`}),` возвращает валидный активный дочерний элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLElement | undefined`}),` — Проверяет актуальность кэша относительно контейнера и возвращает текущий активный элемент, выполняя поиск по `,c.jsx(n.code,{children:".${activeClass}"}),` при отсутствии кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Разрешает и возвращает родительский элемент контейнера из переданного `,c.jsx(n.code,{children:`Ref`}),`, прямого элемента или функции-геттера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(targetElement: HTMLElement): this`}),` — Очищает прежние активные классы, добавляет `,c.jsx(n.code,{children:`activeClass`}),` к `,c.jsx(n.code,{children:`targetElement`}),`, обновляет `,c.jsx(n.code,{children:`current`}),` и синхронизирует `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Сбрасывает кэшированную ссылку `,c.jsx(n.code,{children:`current`}),` и `,c.jsx(n.code,{children:`id`}),` без изменения DOM-классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Вызывает `,c.jsx(n.code,{children:`reset()`}),` и удаляет `,c.jsx(n.code,{children:`activeClass`}),` со всех элементов внутри контейнера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDefault(): this`}),` — Инициализирует элемент по `,c.jsx(n.code,{children:`activeSelector`}),` (или первый элемент по `,c.jsx(n.code,{children:`selector`}),`), если активный элемент ещё не выбран.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionActive`}),` создаётся внутри `,c.jsx(n.code,{children:`FocusDirectionInclude`}),`, доступен через `,c.jsx(n.code,{children:`getActive()`}),` и формирует `,c.jsx(n.code,{children:`aria-activedescendant`}),` в геттере `,c.jsx(n.code,{children:`binds`}),` контейнера:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.item',
  '.item--selected',
  'item--focus',
  true
)

// Прямой доступ к менеджеру активного состояния:
focusDirection.getActive().id
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};