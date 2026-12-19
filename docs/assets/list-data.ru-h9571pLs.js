import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/7. Управление списками`}),`
`,c.jsx(n.h1,{id:`управление-списками`,children:`Управление списками`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.strong,{children:`ListDataRef`}),` — это контроллер для управления сложными списками данных, выпадающими меню и деревьями в экосистеме `,c.jsx(n.strong,{children:`Vue 3`}),`. Он автоматизирует рутинные задачи по фильтрации, выделению элементов, управлению фокусом и работе со вложенными структурами.`]}),`
`,c.jsx(n.h2,{id:`инициализация-и-данные`,children:`Инициализация и Данные`}),`
`,c.jsx(n.p,{children:`Контроллер принимает реактивные источники данных и предоставляет оптимизированные наборы свойств для отрисовки компонентов.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { ListDataRef } from '@dxtmisha/functional'

const items = ref([{ value: 1, label: 'Пункт' }, ...])
const controller = new ListDataRef(items)

// 1. Полный набор данных для отрисовки (с состоянием focus/selected/disabled)
const list = controller.fullData 

// 2. Оптимизированный список (liteData)
// Автоматически упрощает структуру при очень больших объемах данных
const fastList = controller.liteData 

// 3. Плоская карта всех элементов (включая вложенные)
const flatMap = controller.map
`})}),`
`,c.jsx(n.h2,{id:`выделение-и-состояние`,children:`Выделение и Состояние`}),`
`,c.jsx(n.p,{children:`Автоматическое управление множественным или одиночным выбором с учетом лимитов и текущего состояния локали.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const selected = ref([1])
// Чтобы пропустить необязательные аргументы, используйте undefined
const controller = new ListDataRef(items, undefined, undefined, undefined, undefined, selected)

// 1. Получение выбранных значений и названий
controller.selectedValues // ComputedRef<[1]>
controller.selectedNames  // ComputedRef<['Пункт']>

// 2. Проверка лимитов (min/max)
controller.isSelectedMax  // True, если выбрано максимально допустимое кол-во
`})}),`
`,c.jsx(n.h2,{id:`навигация-и-фокус`,children:`Навигация и Фокус`}),`
`,c.jsx(n.p,{children:`Контроллер предоставляет систему методов для «умного» перемещения по списку. Навигация автоматически пропускает неактивные элементы и заголовки групп, работая только с доступными для выбора пунктами.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const focus = ref(1)
const controller = new ListDataRef(items, focus)

// 1. Состояния фокуса и поиска
controller.isFocus()        // Проверка корректности текущего фокуса
controller.isHighlight()    // Есть ли совпадения при поиске
controller.highlightFirstItem // Индекс первого найденного элемента

// 2. Относительная навигация (от выделенного элемента)
const next = controller.getSelectedNext() // Индекс следующего доступного пункта
const prev = controller.getSelectedPrev() // Индекс предыдущего доступного пункта

// 3. Свободная навигация (по шагам или объектам)
const item = controller.getItemByStep(currentItem, 2) // Через 2 пункта от текущего
const firstInGroup = controller.getFirstItemByParent('group-id') // Первый в группе
`})}),`
`,c.jsx(n.h2,{id:`работа-с-вложенностью`,children:`Работа с вложенностью`}),`
`,c.jsxs(n.p,{children:[`Для работы с группами или древовидными структурами используется метод `,c.jsx(n.code,{children:`getSubList()`}),`. Он создает новый экземпляр контроллера для вложенных данных, сохраняя общую связь с глобальным состоянием фокуса и выделения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Внутри компонента группы или выпадающего меню:
const subController = controller.getSubList(groupItem)

// subController будет автоматически следить за изменениями в родительском списке
const subItems = subController.fullData
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};