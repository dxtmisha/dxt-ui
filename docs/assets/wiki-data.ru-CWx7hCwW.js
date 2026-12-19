import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/4. Настройка данных Wiki`}),`
`,c.jsx(n.h1,{id:`настройка-данных-wiki`,children:`Настройка данных Wiki`}),`
`,c.jsxs(n.p,{children:[`Для управления демонстрационными данными и аргументами Storybook в рамках конкретного проекта (например, `,c.jsx(n.code,{children:`d1`}),`) используется файл `,c.jsx(n.code,{children:`src/wiki/wiki.ts`}),`. Этот файл позволяет дополнять или переопределять глобальные настройки Wiki, заданные в основном пакете `,c.jsx(n.code,{children:`@dxtmisha/wiki`}),`.`]}),`
`,c.jsx(n.h3,{id:`зачем-это-нужно`,children:`Зачем это нужно?`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`wiki.ts`}),` служит центральной точкой конфигурации для:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Переопределения значений по умолчанию для аргументов Storybook (например, текста кнопок или иконок).`}),`
`,c.jsx(n.li,{children:`Настройки списков выбора (options) для специфичных для проекта ресурсов.`}),`
`,c.jsx(n.li,{children:`Добавления уникальных демонстрационных данных, которые не входят в базовую библиотеку.`}),`
`]}),`
`,c.jsx(n.h3,{id:`как-работать-с-файлом`,children:`Как работать с файлом`}),`
`,c.jsxs(n.p,{children:[`В каждом пакете компонентов (например, в `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`) файл `,c.jsx(n.code,{children:`src/wiki/wiki.ts`}),` экспортирует объект типа `,c.jsx(n.code,{children:`StorybookArgsToList`}),`. Этот объект импортирует базовые данные `,c.jsx(n.code,{children:`wiki`}),` и модифицирует их по необходимости.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StorybookControl, StorybookCategory, type StorybookArgsToList } from '@dxtmisha/wiki'
import { wiki } from '@dxtmisha/wiki/media'

export const wikiD1: StorybookArgsToList = {
  // 1. Наследование: Переопределяем существующий аргумент 'image.value'
  'image.value': {
    ...wiki['image.value'],
    options: {
      ...wiki['image.value']?.options,
      value: 'mail-01'
    }
  },

  // 2. Новый параметр: Создаем полностью новое свойство
  'my.new.parameter': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.technical,
      description: 'Описание полностью нового параметра, которого нет в базе',
      value: 'Default Value'
    }
  }
}
`})}),`
`,c.jsx(n.h2,{id:`принципы-именования-ключей`,children:`Принципы именования ключей`}),`
`,c.jsxs(n.p,{children:[`Выбор названия ключа в объекте `,c.jsx(n.code,{children:`wiki`}),` определяет область применения настроек:`]}),`
`,c.jsx(n.h4,{id:`глобальные-свойства`,children:`Глобальные свойства`}),`
`,c.jsxs(n.p,{children:[`Если ключ состоит только из названия свойства (например, `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`size`}),`, `,c.jsx(n.code,{children:`text`}),`), настройки считаются `,c.jsx(n.strong,{children:`глобальными`}),`. Они автоматически применяются ко всем компонентам, в которых присутствует данное свойство. Это удобно для задания единых описаний или типов контролов для всей библиотеки.`]}),`
`,c.jsx(n.h4,{id:`специфичные-свойства`,children:`Специфичные свойства`}),`
`,c.jsxs(n.p,{children:[`Если ключ содержит точку, он интерпретируется как `,c.jsx(n.code,{children:`[ComponentName].[PropertyName]`}),` (например, `,c.jsx(n.code,{children:`button.size`}),`, `,c.jsx(n.code,{children:`input.value`}),`).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Настройки применяются `,c.jsx(n.strong,{children:`только к указанному компоненту`}),`.`]}),`
`,c.jsx(n.li,{children:`Эти значения имеют приоритет перед глобальными настройками.`}),`
`,c.jsx(n.li,{children:`Позволяет задать уникальное поведение или значения по умолчанию для конкретного элемента, не затрагивая остальные.`}),`
`]}),`
`,c.jsx(n.h2,{id:`структура-типов-данных`,children:`Структура типов данных`}),`
`,c.jsxs(n.p,{children:[`Для корректной настройки файла `,c.jsx(n.code,{children:`wiki.ts`}),` важно понимать структуру используемых типов. Ниже приведено детальное описание основного типа `,c.jsx(n.code,{children:`StorybookArgsToList`}),` и его составляющих.`]}),`
`,c.jsx(n.h3,{id:`storybookargstolist`,children:c.jsx(n.code,{children:`StorybookArgsToList`})}),`
`,c.jsxs(n.p,{children:[`Это объектный тип (`,c.jsx(n.code,{children:`Record`}),`), используемый для конфигурации аргументов.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ключ (Key)`}),`: Название аргумента (строка).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Значение (Value)`}),`: Объект типа `,c.jsx(n.code,{children:`StorybookArgsToItem`}),`.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`storybookargstoitem`,children:c.jsx(n.code,{children:`StorybookArgsToItem`})}),`
`,c.jsx(n.p,{children:`Описывает конфигурацию конкретного элемента управления в Storybook.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: StorybookControl`}),` — определяет тип интерфейса для управления значением (текстовое поле, переключатель и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: StorybookArgsToOptionsByType`}),` — объект расширенных настроек поведения и отображения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDemo?: boolean`}),` — указывает, что параметр предназначен только для демонстрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`demo?: any`}),` — демонстрационные данные, которые будут подставлены в примеры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`demoOptions?: Record<string, any>`}),` — дополнительные параметры демонстрации для элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hide?: boolean`}),` — позволяет скрыть параметр из таблицы аргументов, если он является чисто техническим.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`storybookargstooptionsbytype`,children:c.jsx(n.code,{children:`StorybookArgsToOptionsByType`})}),`
`,c.jsx(n.p,{children:`Объект для настройки метаданных и ограничений аргумента.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: StorybookCategory`}),` — название категории для группировки в таблице (используйте значения из перечисления `,c.jsx(n.code,{children:`StorybookCategory`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: StorybookControl | string | string[]`}),` — тип данных или целевой тип элемента управления (например, `,c.jsx(n.code,{children:`'string'`}),`, `,c.jsx(n.code,{children:`['string', 'File']`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: string | number | boolean`}),` — значение, которое будет отображаться как "по умолчанию" в документации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: any`}),` — текущее значение аргумента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: StorybookArgsToDescription`}),` (`,c.jsx(n.code,{children:`string | Record<string, string>`}),`) — описание свойства. Может быть строкой или объектом с переводами по языкам (`,c.jsx(n.code,{children:`en`}),`, `,c.jsx(n.code,{children:`ru`}),`, `,c.jsx(n.code,{children:`vi`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: (string | number)[] | Record<string, string>`}),` — список доступных вариантов для выбора (актуально для типа `,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number`}),` / `,c.jsx(n.code,{children:`max?: number`}),` — минимальное и максимальное значение для числовых контролов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`order?: number`}),` — числовой индекс для сортировки аргументов в списке.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`перечисления-enums`,children:`Перечисления (Enums)`}),`
`,c.jsx(n.h4,{id:`storybookcontrol`,children:c.jsx(n.code,{children:`StorybookControl`})}),`
`,c.jsx(n.p,{children:`Определяет визуальный тип контрола:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text`}),` — текстовое поле.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — строковый ввод.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`number`}),` — ввод числа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — переключатель (true/false).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select`}),` — выпадающий список (требует заполнения `,c.jsx(n.code,{children:`options`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array`}),` — ввод массива значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`object`}),` — редактор JSON-объектов.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`storybookcategory`,children:c.jsx(n.code,{children:`StorybookCategory`})}),`
`,c.jsx(n.p,{children:`Используется для группировки свойств в логические блоки:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actions`}),` (`,c.jsx(n.code,{children:`'Actions'`}),`) — действия и события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`adaptive`}),` (`,c.jsx(n.code,{children:`'Adaptive'`}),`) — параметры адаптивности и адаптивного выравнивания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aria`}),` (`,c.jsx(n.code,{children:`'ARIA'`}),`) — атрибуты доступности (ARIA).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrow`}),` (`,c.jsx(n.code,{children:`'Arrow'`}),`) — параметры стрелок и индикаторов направления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attributes`}),` (`,c.jsx(n.code,{children:`'Attributes'`}),`) — HTML-атрибуты и системные свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bars`}),` (`,c.jsx(n.code,{children:`'Bars'`}),`) — параметры полос, панелей и индикаторов прогресса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`counter`}),` (`,c.jsx(n.code,{children:`'Counter'`}),`) — параметры счетчиков и бейджей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`form`}),` (`,c.jsx(n.code,{children:`'Form'`}),`) — свойства формы и элементов ввода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hook`}),` (`,c.jsx(n.code,{children:`'Hook'`}),`) — параметры хуков и composable-функций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon`}),` (`,c.jsx(n.code,{children:`'Icon'`}),`) — параметры иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`information`}),` (`,c.jsx(n.code,{children:`'Information'`}),`) — информационные свойства и подсказки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask`}),` (`,c.jsx(n.code,{children:`'Mask'`}),`) — параметры масок ввода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`option`}),` (`,c.jsx(n.code,{children:`'Options'`}),`) — опции и списки выбора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search`}),` (`,c.jsx(n.code,{children:`'Search'`}),`) — параметры поиска и фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort`}),` (`,c.jsx(n.code,{children:`'Sort'`}),`) — параметры сортировки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status`}),` (`,c.jsx(n.code,{children:`'Status'`}),`) — состояния компонента (загрузка, ошибка, активность и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style`}),` (`,c.jsx(n.code,{children:`'Styles'`}),`) — параметры внешнего вида и стилей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`technical`}),` (`,c.jsx(n.code,{children:`'Technical'`}),`) — технические и внутренние настройки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text`}),` (`,c.jsx(n.code,{children:`'Text'`}),`) — текстовые параметры и типографика.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),` (`,c.jsx(n.code,{children:`'Values'`}),`) — основные значения компонента.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};