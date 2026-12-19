import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/3. Типы`}),`
`,c.jsx(n.h1,{id:`типы-_type`,children:`Типы (_type)`}),`
`,c.jsxs(n.p,{children:[`Системный флаг `,c.jsx(n.code,{children:`_type`}),` является ключевым мета-параметром конфигурационного узла. Он указывает процессору сборки, по какому архитектурному сценарию следует обрабатывать текущий узел (как CSS-переменную, медиа-запрос, псевдоэлемент, модификатор BEM и т.д.). Указание типа критически важно для корректной генерации SCSS-миксинов и интерфейсов TypeScript.`]}),`
`,c.jsx(n.h2,{id:`поведение-по-умолчанию-и-автоопределение`,children:`Поведение по умолчанию и автоопределение`}),`
`,c.jsxs(n.p,{children:[`Если параметр `,c.jsx(n.code,{children:`_type`}),` явно не задан, интерпретатор применяет алгоритм автоматического вывода:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Распознавание по ключу:`}),` Движок сканирует имя свойства на наличие зарегистрированных символов-алиасов или префиксов вида `,c.jsx(n.code,{children:`[тип]|[название_свойства]`}),`. Если совпадение найдено, узлу автоматически присваивается соответствующий тип.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сквозная передача (Bypass):`}),` Если ключ не содержит служебных префиксов, флаг `,c.jsx(n.code,{children:`_type`}),` остается `,c.jsx(n.code,{children:`undefined`}),`. Такие узлы игнорируются структурными конвертерами TypeScript и передаются непосредственно в глобальную генерацию SCSS-карт как базовые физические CSS-свойства (key-value).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`доступные-типы-propertytype`,children:`Доступные типы (PropertyType)`}),`
`,c.jsxs(n.p,{children:[`Система поддерживает обширный набор спецификаторов (`,c.jsx(n.code,{children:`_type`}),`), покрывающих любые потребности верстки:`]}),`
`,c.jsx(n.h3,{id:`базовые-стили-и-переменные`,children:`Базовые стили и Переменные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property`}),` — Обозначает стандартное физическое CSS-свойство компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`var`}),` — Указывает, что узел нужно сгенерировать как пользовательскую CSS-переменную (variable).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`архитектурные-узлы`,children:`Архитектурные узлы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design`}),` — Системное имя основного дизайна сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component`}),` — Базовое наименование UI-компонента для формирования SCSS-карт.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`class`}),` — Явное задание кастомного имени CSS-класса под текущий узел.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`theme`}),` — Указывает, что ветка содержит переопределения для генерации специфичной темы.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`элементы-и-модификаторы-bem`,children:`Элементы и Модификаторы (BEM)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subclass`}),` — Подкласс (вложенный элемент компонента), находящийся внутри основного блока.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`state`}),` — Определяет вариации и дополнительные состояния элемента (например, модификаторы BEM).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`virtual`}),` — Виртуальный псевдоэлемент (`,c.jsx(n.code,{children:`::before`}),`, `,c.jsx(n.code,{children:`::after`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector`}),` — Определяет под-свойства и псевдоклассы элемента (например, `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:focus`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`адаптивность-responsive--container`,children:`Адаптивность (Responsive & Container)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`media`}),` / `,c.jsx(n.code,{children:`media-max`}),` — Определение свойств под конкретный медиа-запрос (с адаптацией по min-width / max-width).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`media-group`}),` / `,c.jsx(n.code,{children:`media-max-group`}),` — Логическая группировка множества свойств внутри медиа-запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`container`}),` / `,c.jsx(n.code,{children:`container-max`}),` / `,c.jsx(n.code,{children:`container-group`}),` / `,c.jsx(n.code,{children:`container-max-group`}),` — Аналогичные типы адаптивности, но привязанные к `,c.jsx(n.code,{children:`container queries`}),` (@container).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`анимации`,children:`Анимации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`animate`}),` — Блок конфигурации свойств CSS-анимации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`animate-frame`}),` — Выделенный кадр внутри `,c.jsx(n.code,{children:`@keyframes`}),` анимации.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`логика-и-шаблоны`,children:`Логика и Шаблоны`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`link`}),` — Системная ссылка на другой элемент внутри дерева для прямого глубокого слияния их свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`link-class`}),` — Ссылка на другой элемент дерева исключительно для заимствования его CSS-класса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file`}),` — Ссылка на внешний физический конфигурационный файл для объединения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mixin`}),` — Вспомогательный примес (mixin), чьи свойства не выведутся напрямую в финальный CSS.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`scss-интеграция-и-служебные`,children:`SCSS интеграция и Служебные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scss`}),` — Задает узел как нативную переменную/блок под формирование чистой SCSS сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`root`}),` — Указывает, что данный узел глобален и должен быть эвакуирован в селектор `,c.jsx(n.code,{children:`:root`}),` (маршрутизация через `,c.jsx(n.code,{children:`@at-root`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`none`}),` — Узел пропускается и полностью исключается из генерации любых данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`other`}),` — Служебный маркер для неопределенных свойств (ведет себя аналогично `,c.jsx(n.code,{children:`none`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`упрощенный-синтаксис-алиасы`,children:`Упрощенный синтаксис (Алиасы)`}),`
`,c.jsxs(n.p,{children:[`Чтобы избежать глубокой вложенности и дублирования служебного объекта `,c.jsx(n.code,{children:`{"_type": "..."}`}),` для каждого узла, система поддерживает краткий синтаксис конфигурации через префиксы ключей. Компилятор автоматически распознает префикс и назначает узлу соответствующий структурный тип (`,c.jsx(n.code,{children:`_type`}),`).`]}),`
`,c.jsx(n.h3,{id:`1-символьные-префиксы-symbols`,children:`1. Символьные префиксы (SYMBOLS)`}),`
`,c.jsx(n.p,{children:`Ряд часто используемых архитектурных типов привязан к быстрым символам-идентификаторам. Достаточно начать имя ключа с этого спецсимвола:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`var`}),`)`]}),` — Описывает системную переменную (Пример: `,c.jsx(n.code,{children:`"$border"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`subclass`}),`)`]}),` — Элемент структуры BEM (Пример: `,c.jsx(n.code,{children:`"#icon"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`state`}),`)`]}),` — Вариации и модификаторы элемента (Пример: `,c.jsx(n.code,{children:`"~primary"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`:`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`selector`}),`)`]}),` — Под-свойства и псевдоклассы элемента (Пример: `,c.jsx(n.code,{children:`":hover"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`::`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`virtual`}),`)`]}),` — Виртуальный псевдоэлемент (Пример: `,c.jsx(n.code,{children:`"::after"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`link`}),`)`]}),` — Системная ссылка на узел дерева.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@@`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`link-class`}),`)`]}),` — Системная ссылка на CSS-класс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`scss`}),`)`]}),` — Нативный SCSS-селектор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&&`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`root`}),`)`]}),` — Перенос логики в глобальную область видимости (через `,c.jsx(n.code,{children:`@at-root`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--`}),` `,c.jsxs(n.em,{children:[`(эквивалент `,c.jsx(n.code,{children:`none`}),`)`]}),` — Вырезание узла и блокировка его генерации при сборке.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`2-универсальный-pipe-синтаксис-`,children:[`2. Универсальный Pipe-синтаксис (`,c.jsx(n.code,{children:`|`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Если для целевого архитектурного типа не предусмотрен спецсимвол (например, `,c.jsx(n.code,{children:`media`}),` или `,c.jsx(n.code,{children:`container-group`}),`), применяется конструкция разделения через вертикальную черту: `,c.jsx(n.code,{children:`[тип]|[название_свойства]`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Парсер автоматически извлекает подстроку слева от `,c.jsx(n.code,{children:`|`}),` и интерпретирует её как системный тип (`,c.jsx(n.code,{children:`_type`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пример:`}),` Конструкция `,c.jsx(n.code,{children:`"media-group|adaptive-block"`}),` определит тип узла как `,c.jsx(n.code,{children:`media-group`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-генерации`,children:`Пример генерации`}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "padding": "12px",             // Без типа (свойство property)
  
  "sm": {                        // Явное указание типа (media)
    "_type": "media",
    "padding": "16px"
  },

  "$border": "8px",              // Алиас: var
  
  "#icon": {                     // Алиас: subclass
    "width": "24px"
  },
  
  ":hover": {                    // Алиас: selector
    "background-color": "#aaaaaa"
  },
  
  "~primary": {                  // Алиас: state
    "color": "#ff0000"
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации стилей (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component-name {
  padding: 12px;
  --sys-[component]-border: 8px;

  @media (min-width: 576px) {  /* Ветка sm (media) */
    padding: 16px;
  }

  &__icon {                    /* Ветка #icon (subclass) */
    width: 24px;
  }

  &:hover {                    /* Ветка :hover (selector) */
    background-color: #aaaaaa;
  }

  &--primary {                 /* Ветка ~primary (state) */
    color: #ff0000;
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};