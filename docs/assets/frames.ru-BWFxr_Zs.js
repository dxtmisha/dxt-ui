import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/2. Работа с фреймами`}),`
`,c.jsx(r.h1,{id:`работа-с-фреймами`,children:`Работа с фреймами`}),`
`,c.jsx(r.p,{children:`Библиотека предоставляет инструменты для управления списком фреймов на текущей странице Figma и отслеживания выбранных элементов. Это позволяет строить сложные интерфейсы навигации и системы массового выбора внутри плагина.`}),`
`,c.jsx(r.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(r.p,{children:`Для автоматической синхронизации данных о фреймах необходимо инициализировать соответствующие обработчики на стороне плагина.`}),`
`,c.jsx(r.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames, FigmaFramesSelected } from '@dxtmisha/figma-code'

// Активация слушателей списка фреймов и управления выбором
FigmaTopLevelFrames.send()
FigmaFramesSelected.send()
`})}),`
`,c.jsx(r.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(r.p,{children:`В интерфейсе доступны данные о всех фреймах страницы и инструменты для управления внутренним списком выбора плагина.`}),`
`,c.jsx(r.h3,{id:`список-фреймов-страницы-vue`,children:`Список фреймов страницы (Vue)`}),`
`,c.jsx(r.p,{children:`Позволяет получить список всех фреймов и секций в корне текущей страницы со скриншотами.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiFrames } from '@dxtmisha/figma-ref'

const { frames, loading } = useFigmaUiFrames()

/* frames.value содержит список объектов:
  {
    id: string,
    name: string,
    image: Uint8Array | string // Скриншот JPG
  }
*/
`})}),`
`,c.jsx(r.h3,{id:`выбранные-элементы-плагина-vue`,children:`Выбранные элементы плагина (Vue)`}),`
`,c.jsx(r.p,{children:`Механизм для отслеживания и изменения списка «выбранных» элементов внутри интерфейса плагина. Это состояние сохраняется глобально на уровне сессии плагина.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { 
  selected,       // Список ID выбранных фреймов
  isSelected,     // Функция проверки: isSelected(id)
  toggleSelected, // Функция переключения: toggleSelected(id, boolean)
} = useFigmaUiSelected()

// Пример использования:
const active = isSelected('1:123')
const toggle = () => toggleSelected('1:123', !active.value)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};