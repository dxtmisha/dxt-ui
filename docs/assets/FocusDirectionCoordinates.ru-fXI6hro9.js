import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FocusDirectionCoordinates - Калькулятор 2D-координат навигации`}),`
`,c.jsx(t.h1,{id:`класс-focusdirectioncoordinates`,children:`Класс FocusDirectionCoordinates`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` — это `,c.jsx(t.strong,{children:`утилитарный класс пространственной геометрии`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, используемый в `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` для вычисления центров элементов и поиска ближайшего кандидата для фокуса в направлении нажатой стрелки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пространственный 2D-поиск`}),` — вычисляет центры элементов-кандидатов через `,c.jsx(t.code,{children:`getBoundingClientRect()`}),` и выбирает ближайший элемент в направлении стрелки (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowRight`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритет выравнивания по оси`}),` — применяет весовой коэффициент `,c.jsx(t.code,{children:`4`}),` к квадрату перпендикулярного расстояния, отдавая приоритет элементам в той же строке или столбце перед диагональными соседями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Порог смещения по направлению`}),` — требует минимальное смещение `,c.jsx(t.code,{children:`1px`}),` по целевой оси для отсечения наложенных или субпиксельно смещённых элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ранний выход без лишних чтений DOM`}),` — проверяет поддерживаемое направление и непустой селектор до обращения к `,c.jsx(t.code,{children:`querySelectorAll`}),` и `,c.jsx(t.code,{children:`getBoundingClientRect()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — безопасно возвращает `,c.jsx(t.code,{children:`undefined`}),` без измерений DOM, если `,c.jsx(t.code,{children:`active.get()`}),` или `,c.jsx(t.code,{children:`active.getElement()`}),` не определены.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует калькулятор 2D-координат с менеджером активного элемента и селектором кандидатов.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: FocusDirectionActive<E>`}),` — Менеджер состояния активного потомка, предоставляющий активный элемент и контейнер.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS-селектор элементов-кандидатов внутри контейнера.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FocusDirectionCoordinates<E>`}),` — Инициализированный экземпляр калькулятора координат.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive, FocusDirectionCoordinates } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(container, '.grid__item')
const coordinates = new FocusDirectionCoordinates(active, '.grid__item')
`})}),`
`,c.jsx(t.h3,{id:`поиск-кандидатов`,children:`Поиск кандидатов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findNearest(direction: string): HTMLElement | undefined`}),` — Находит и возвращает ближайший элемент-кандидат в указанном направлении (`,c.jsx(t.code,{children:`'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'`}),`) или `,c.jsx(t.code,{children:`undefined`}),`, если подходящий элемент не найден.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`focuscoordinates`,children:`FocusCoordinates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`x: number`}),` — Горизонтальная координата центра элемента или разницы координат.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`y: number`}),` — Вертикальная координата центра элемента или разницы координат.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` создаётся внутри `,c.jsx(t.code,{children:`FocusDirectionInclude`}),`, доступен через `,c.jsx(t.code,{children:`getCoordinates()`}),` и обеспечивает поиск следующего элемента в методе `,c.jsx(t.code,{children:`move()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.grid__item'
)

const nextElement = focusDirection.getCoordinates().findNearest('ArrowRight')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};