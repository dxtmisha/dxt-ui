import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FocusDirectionCoordinates - Калькулятор 2D-координат навигации`}),`
`,c.jsx(n.h1,{id:`класс-focusdirectioncoordinates`,children:`Класс FocusDirectionCoordinates`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` — это `,c.jsx(n.strong,{children:`утилитарный класс пространственной геометрии`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, используемый в `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` для вычисления центров элементов и поиска ближайшего кандидата для фокуса в направлении нажатой стрелки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пространственный 2D-поиск`}),` — вычисляет центры элементов-кандидатов через `,c.jsx(n.code,{children:`getBoundingClientRect()`}),` и выбирает ближайший элемент в направлении стрелки (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowRight`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритет выравнивания по оси`}),` — применяет весовой коэффициент `,c.jsx(n.code,{children:`4`}),` к квадрату перпендикулярного расстояния, отдавая приоритет элементам в той же строке или столбце перед диагональными соседями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Порог смещения по направлению`}),` — требует минимальное смещение `,c.jsx(n.code,{children:`1px`}),` по целевой оси для отсечения наложенных или субпиксельно смещённых элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ранний выход без лишних чтений DOM`}),` — проверяет поддерживаемое направление и непустой селектор до обращения к `,c.jsx(n.code,{children:`querySelectorAll`}),` и `,c.jsx(n.code,{children:`getBoundingClientRect()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — безопасно возвращает `,c.jsx(n.code,{children:`undefined`}),` без измерений DOM, если `,c.jsx(n.code,{children:`active.get()`}),` или `,c.jsx(n.code,{children:`active.getElement()`}),` не определены.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует калькулятор 2D-координат с менеджером активного элемента и селектором кандидатов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: FocusDirectionActive<E>`}),` — Менеджер состояния активного потомка, предоставляющий активный элемент и контейнер.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS-селектор элементов-кандидатов внутри контейнера.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FocusDirectionCoordinates<E>`}),` — Инициализированный экземпляр калькулятора координат.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive, FocusDirectionCoordinates } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(container, '.grid__item')
const coordinates = new FocusDirectionCoordinates(active, '.grid__item')
`})}),`
`,c.jsx(n.h3,{id:`поиск-кандидатов`,children:`Поиск кандидатов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findNearest(direction: string): HTMLElement | undefined`}),` — Находит и возвращает ближайший элемент-кандидат в указанном направлении (`,c.jsx(n.code,{children:`'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'`}),`) или `,c.jsx(n.code,{children:`undefined`}),`, если подходящий элемент не найден.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`focuscoordinates`,children:`FocusCoordinates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`x: number`}),` — Горизонтальная координата центра элемента или разницы координат.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`y: number`}),` — Вертикальная координата центра элемента или разницы координат.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` создаётся внутри `,c.jsx(n.code,{children:`FocusDirectionInclude`}),`, доступен через `,c.jsx(n.code,{children:`getCoordinates()`}),` и обеспечивает поиск следующего элемента в методе `,c.jsx(n.code,{children:`move()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.grid__item'
)

const nextElement = focusDirection.getCoordinates().findNearest('ArrowRight')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};