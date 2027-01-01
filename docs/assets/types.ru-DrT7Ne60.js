import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/3. Типы`}),`
`,c.jsx(t.h1,{id:`типы-_type`,children:`Типы (_type)`}),`
`,c.jsxs(t.p,{children:[`Системный флаг `,c.jsx(t.code,{children:`_type`}),` является ключевым мета-параметром конфигурационного узла. Он указывает процессору сборки, по какому архитектурному сценарию следует обрабатывать текущий узел (как CSS-переменную, медиа-запрос, псевдоэлемент, модификатор BEM и т.д.). Указание типа критически важно для корректной генерации SCSS-миксинов и интерфейсов TypeScript.`]}),`
`,c.jsx(t.h2,{id:`поведение-по-умолчанию-и-автоопределение`,children:`Поведение по умолчанию и автоопределение`}),`
`,c.jsxs(t.p,{children:[`Если параметр `,c.jsx(t.code,{children:`_type`}),` явно не задан, интерпретатор применяет алгоритм автоматического вывода:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Распознавание по ключу:`}),` Движок сканирует имя свойства на наличие зарегистрированных символов-алиасов или префиксов вида `,c.jsx(t.code,{children:`[тип]|[название_свойства]`}),`. Если совпадение найдено, узлу автоматически присваивается соответствующий тип.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сквозная передача (Bypass):`}),` Если ключ не содержит служебных префиксов, флаг `,c.jsx(t.code,{children:`_type`}),` остается `,c.jsx(t.code,{children:`undefined`}),`. Такие узлы игнорируются структурными конвертерами TypeScript и передаются непосредственно в глобальную генерацию SCSS-карт как базовые физические CSS-свойства (key-value).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`доступные-типы-propertytype`,children:`Доступные типы (PropertyType)`}),`
`,c.jsxs(t.p,{children:[`Система поддерживает обширный набор спецификаторов (`,c.jsx(t.code,{children:`_type`}),`), покрывающих любые потребности верстки:`]}),`
`,c.jsx(t.h3,{id:`базовые-стили-и-переменные`,children:`Базовые стили и Переменные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property`}),` — Обозначает стандартное физическое CSS-свойство компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`var`}),` — Указывает, что узел нужно сгенерировать как пользовательскую CSS-переменную (variable).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`архитектурные-узлы`,children:`Архитектурные узлы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design`}),` — Системное имя основного дизайна сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component`}),` — Базовое наименование UI-компонента для формирования SCSS-карт.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`class`}),` — Явное задание кастомного имени CSS-класса под текущий узел.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`theme`}),` — Указывает, что ветка содержит переопределения для генерации специфичной темы.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`элементы-и-модификаторы-bem`,children:`Элементы и Модификаторы (BEM)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subclass`}),` — Подкласс (вложенный элемент компонента), находящийся внутри основного блока.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`state`}),` — Определяет вариации и дополнительные состояния элемента (например, модификаторы BEM).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`virtual`}),` — Виртуальный псевдоэлемент (`,c.jsx(t.code,{children:`::before`}),`, `,c.jsx(t.code,{children:`::after`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector`}),` — Определяет под-свойства и псевдоклассы элемента (например, `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:focus`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`адаптивность-responsive--container`,children:`Адаптивность (Responsive & Container)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`media`}),` / `,c.jsx(t.code,{children:`media-max`}),` — Определение свойств под конкретный медиа-запрос (с адаптацией по min-width / max-width).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`media-group`}),` / `,c.jsx(t.code,{children:`media-max-group`}),` — Логическая группировка множества свойств внутри медиа-запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`container`}),` / `,c.jsx(t.code,{children:`container-max`}),` / `,c.jsx(t.code,{children:`container-group`}),` / `,c.jsx(t.code,{children:`container-max-group`}),` — Аналогичные типы адаптивности, но привязанные к `,c.jsx(t.code,{children:`container queries`}),` (@container).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`анимации`,children:`Анимации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`animate`}),` — Блок конфигурации свойств CSS-анимации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`animate-frame`}),` — Выделенный кадр внутри `,c.jsx(t.code,{children:`@keyframes`}),` анимации.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`логика-и-шаблоны`,children:`Логика и Шаблоны`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`link`}),` — Системная ссылка на другой элемент внутри дерева для прямого глубокого слияния их свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`link-class`}),` — Ссылка на другой элемент дерева исключительно для заимствования его CSS-класса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file`}),` — Ссылка на внешний физический конфигурационный файл для объединения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mixin`}),` — Вспомогательный примес (mixin), чьи свойства не выведутся напрямую в финальный CSS.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`scss-интеграция-и-служебные`,children:`SCSS интеграция и Служебные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scss`}),` — Задает узел как нативную переменную/блок под формирование чистой SCSS сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`root`}),` — Указывает, что данный узел глобален и должен быть эвакуирован в селектор `,c.jsx(t.code,{children:`:root`}),` (маршрутизация через `,c.jsx(t.code,{children:`@at-root`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`none`}),` — Узел пропускается и полностью исключается из генерации любых данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`other`}),` — Служебный маркер для неопределенных свойств (ведет себя аналогично `,c.jsx(t.code,{children:`none`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`упрощенный-синтаксис-алиасы`,children:`Упрощенный синтаксис (Алиасы)`}),`
`,c.jsxs(t.p,{children:[`Чтобы избежать глубокой вложенности и дублирования служебного объекта `,c.jsx(t.code,{children:`{"_type": "..."}`}),` для каждого узла, система поддерживает краткий синтаксис конфигурации через префиксы ключей. Компилятор автоматически распознает префикс и назначает узлу соответствующий структурный тип (`,c.jsx(t.code,{children:`_type`}),`).`]}),`
`,c.jsx(t.h3,{id:`1-символьные-префиксы-symbols`,children:`1. Символьные префиксы (SYMBOLS)`}),`
`,c.jsx(t.p,{children:`Ряд часто используемых архитектурных типов привязан к быстрым символам-идентификаторам. Достаточно начать имя ключа с этого спецсимвола:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`var`}),`)`]}),` — Описывает системную переменную (Пример: `,c.jsx(t.code,{children:`"$border"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`subclass`}),`)`]}),` — Элемент структуры BEM (Пример: `,c.jsx(t.code,{children:`"#icon"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`~`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`state`}),`)`]}),` — Вариации и модификаторы элемента (Пример: `,c.jsx(t.code,{children:`"~primary"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`:`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`selector`}),`)`]}),` — Под-свойства и псевдоклассы элемента (Пример: `,c.jsx(t.code,{children:`":hover"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`::`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`virtual`}),`)`]}),` — Виртуальный псевдоэлемент (Пример: `,c.jsx(t.code,{children:`"::after"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`link`}),`)`]}),` — Системная ссылка на узел дерева.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@@`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`link-class`}),`)`]}),` — Системная ссылка на CSS-класс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`scss`}),`)`]}),` — Нативный SCSS-селектор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&&`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`root`}),`)`]}),` — Перенос логики в глобальную область видимости (через `,c.jsx(t.code,{children:`@at-root`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--`}),` `,c.jsxs(t.em,{children:[`(эквивалент `,c.jsx(t.code,{children:`none`}),`)`]}),` — Вырезание узла и блокировка его генерации при сборке.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`2-универсальный-pipe-синтаксис-`,children:[`2. Универсальный Pipe-синтаксис (`,c.jsx(t.code,{children:`|`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Если для целевого архитектурного типа не предусмотрен спецсимвол (например, `,c.jsx(t.code,{children:`media`}),` или `,c.jsx(t.code,{children:`container-group`}),`), применяется конструкция разделения через вертикальную черту: `,c.jsx(t.code,{children:`[тип]|[название_свойства]`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Парсер автоматически извлекает подстроку слева от `,c.jsx(t.code,{children:`|`}),` и интерпретирует её как системный тип (`,c.jsx(t.code,{children:`_type`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пример:`}),` Конструкция `,c.jsx(t.code,{children:`"media-group|adaptive-block"`}),` определит тип узла как `,c.jsx(t.code,{children:`media-group`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-генерации`,children:`Пример генерации`}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации стилей (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component-name {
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};