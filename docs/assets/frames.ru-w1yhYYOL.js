import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/2. Работа с фреймами`}),`
`,c.jsx(t.h1,{id:`работа-с-фреймами`,children:`Работа с фреймами`}),`
`,c.jsx(t.p,{children:`Библиотека предоставляет инструменты для управления списком фреймов на текущей странице Figma и отслеживания выбранных элементов. Это позволяет строить сложные интерфейсы навигации и системы массового выбора внутри плагина.`}),`
`,c.jsx(t.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(t.p,{children:`Для автоматической синхронизации данных о фреймах необходимо инициализировать соответствующие обработчики на стороне плагина.`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames, FigmaFramesSelected } from '@dxtmisha/figma-code'

// Активация слушателей списка фреймов и управления выбором
FigmaTopLevelFrames.send()
FigmaFramesSelected.send()
`})}),`
`,c.jsx(t.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(t.p,{children:`В интерфейсе доступны данные о всех фреймах страницы и инструменты для управления внутренним списком выбора плагина.`}),`
`,c.jsx(t.h3,{id:`список-фреймов-страницы-vue`,children:`Список фреймов страницы (Vue)`}),`
`,c.jsx(t.p,{children:`Позволяет получить список всех фреймов и секций в корне текущей страницы со скриншотами.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaUiFrames } from '@dxtmisha/figma-ref'

const { frames, loading } = useFigmaUiFrames()

/* frames.value содержит список объектов:
  {
    id: string,
    name: string,
    image: Uint8Array | string // Скриншот JPG
  }
*/
`})}),`
`,c.jsx(t.h3,{id:`выбранные-элементы-плагина-vue`,children:`Выбранные элементы плагина (Vue)`}),`
`,c.jsx(t.p,{children:`Механизм для отслеживания и изменения списка «выбранных» элементов внутри интерфейса плагина. Это состояние сохраняется глобально на уровне сессии плагина.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { 
  selected,       // Список ID выбранных фреймов
  isSelected,     // Функция проверки: isSelected(id)
  toggleSelected, // Функция переключения: toggleSelected(id, boolean)
} = useFigmaUiSelected()

// Пример использования:
const active = isSelected('1:123')
const toggle = () => toggleSelected('1:123', !active.value)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};