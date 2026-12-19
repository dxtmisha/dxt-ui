import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/2. Структура`}),`
`,c.jsx(n.h1,{id:`структура`,children:`Структура`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`properties.json`}),` имеет древовидную структуру. Ключи на каждом уровне могут выступать в качестве имен (селекторов) или служебных настроек. Само значение (листовой узел) представляет собой конфигурационный объект `,c.jsx(n.code,{children:`PropertyItem`}),`. Любое стандартное CSS свойство, указанное как ключ, будет преобразовано в правильный CSS синтаксис.`]}),`
`,c.jsxs(n.p,{children:[`Ниже приведена базовая структура, демонстрирующая определение стилей, модификаторов состояний (`,c.jsx(n.code,{children:`hover`}),`, `,c.jsx(n.code,{children:`disabled`}),`) и вариаций, которые транслируются во Vue Props.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "padding": "var(--sys-height) * {sys.spacing.adaptive.md}",
  
  "hover": {
    "gradient-opacity": "{sys.opacity.hover}"
  },

  "disabled": {
    "color": "{sys.palette.onSurface}",
    "color-opacity": "{sys.opacity.surface.disabled}"
  },

  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "palette-background": "{sys.palette.primary}",
    "active": {
      "box-shadow": "{sys.shadow.lg}"
    },
    "_category": "style",
    "_default": true
  },

  "~size": {
    "sm": {
      "height": "{ref.spacing.10}"
    },
    "md": {
      "height": "{ref.spacing.12}"
    },
    "_default": "md"
  }
}
`})}),`
`,c.jsx(n.p,{children:`Генератор свойств обрабатывает данную структуру по следующим правилам компиляции:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Ключи физических свойств (например, `,c.jsx(n.code,{children:`padding`}),`) генерируются как свойства CSS-класса `,c.jsx(n.code,{children:`.component`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ссылки на дизайн-токены в формате `,c.jsx(n.code,{children:`{...}`}),` разрешаются в соответствующие CSS-переменные дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[`Вариации свойств, отмеченные префиксом `,c.jsx(n.code,{children:`~`}),`, преобразуются в CSS-модификаторы (например, `,c.jsx(n.code,{children:`--primary`}),`) и транслируются в интерфейс компонента (props TypeScript).`]}),`
`]}),`
`,c.jsx(n.p,{children:`Сгенерированный SCSS-код:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  padding: calc(var(--sys-height) * var(--sys-spacing-adaptive-md));

  /* Псевдоклассы состояний */
  &:hover {
    --component-gradient-opacity: var(--sys-opacity-hover);
  }
  &:disabled {
    color: var(--sys-palette-onSurface);
    --component-color-opacity: var(--sys-opacity-surface-disabled);
  }

  /* Модификатор категории "style": --primary */
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
    
    &:active {
      box-shadow: var(--sys-shadow-lg);
    }
  }

  /* Модификаторы группы "size" */
  &--size-sm { height: var(--ref-spacing-10); }
  &--size-md { height: var(--ref-spacing-12); }
}
`})}),`
`,c.jsxs(n.p,{children:[`Сгенерированный интерфейс Vue Props (`,c.jsx(n.code,{children:`props.ts`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type PropsToken = {
  // :type [!] System label / Системная метка
  primary?: boolean
  size?: 'sm' | 'md'
  // :type [!] System label / Системная метка
}

export const defaults: object = {
  // :default [!] System label / Системная метка
  primary: true,
  size: 'md'
  // :default [!] System label / Системная метка
}
`})}),`
`,c.jsx(n.p,{children:`Сгенерированная логика привязки классов:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'component': true,
    'component--primary': props.primary,
    [\`component--size--\${props.size}\`]: inArray(propsValues.size, props.size)
    // :classes-values [!] System label / Системная метка
  }
}))
`})}),`
`,c.jsx(n.h2,{id:`иерархия-ключей`,children:`Иерархия ключей`}),`
`,c.jsx(n.p,{children:`Стандартный паттерн иерархии ключей:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Корневой узел — `,c.jsx(n.code,{children:`[Название группы или дизайна]`}),` (например, `,c.jsx(n.code,{children:`ui`}),`, `,c.jsx(n.code,{children:`d1`}),`)`]}),`
`,c.jsxs(n.li,{children:[`Подузел — `,c.jsx(n.code,{children:`[Название компонента]`}),` (например, `,c.jsx(n.code,{children:`component`}),`)`]}),`
`,c.jsxs(n.li,{children:[`Элементы — `,c.jsx(n.code,{children:`[Физические CSS-свойства или вложенные классы]`}),` (например, `,c.jsx(n.code,{children:`background`}),`, `,c.jsx(n.code,{children:`size`}),`, `,c.jsx(n.code,{children:`hover`}),`, `,c.jsx(n.code,{children:`--padding`}),`)`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование-ссылок`,children:`Использование ссылок`}),`
`,c.jsxs(n.p,{children:[`Значения, обёрнутые в фигурные скобки (например, `,c.jsx(n.code,{children:`"{sys.palette.primary}"`}),` или `,c.jsx(n.code,{children:`"{ref.spacing.10}"`}),`), позволяют динамически ссылаться на дизайн-токены системы. При сборке генератор автоматически заменяет их на реальные CSS-переменные или абсолютные значения.`]}),`
`,c.jsx(n.h2,{id:`служебные-флаги`,children:`Служебные флаги`}),`
`,c.jsxs(n.p,{children:[`Специальные ключи конфигурации (флаги) используются для управления генерацией стилей. Все они начинаются со знака подчеркивания `,c.jsx(n.code,{children:`_`}),`.`]}),`
`,c.jsx(n.h3,{id:`основные-идентификаторы`,children:`Основные идентификаторы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_type: string`}),` — Определяет тип компонента или правила генерации (`,c.jsx(n.code,{children:`var`}),`, `,c.jsx(n.code,{children:`state`}),`, `,c.jsx(n.code,{children:`subclass`}),`, `,c.jsx(n.code,{children:`media`}),` и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_category: string`}),` — Дополнительный определитель категории для сортировки или фильтрации.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`модификаторы-поведения`,children:`Модификаторы поведения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_var: boolean`}),` — Заставляет генератор дополнительно создать CSS переменную `,c.jsx(n.code,{children:`--name: value`}),` для узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_state: boolean`}),` — Помечает текущий узел как состояние (аналог `,c.jsx(n.code,{children:`_type: "state"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_subclass: boolean`}),` — Помечает текущий узел как подкласс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_prop: boolean`}),` — Указывает, что это значение следует экспортировать как Vue/React Prop (реактивное свойство) в `,c.jsx(n.code,{children:`props.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_theme: string`}),` — Привязывает текущие стили к конкретной теме.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инструменты-значений`,children:`Инструменты значений`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_rename: string`}),` — Переопределяет название свойства или класса в конечном коде. (Например, ключ `,c.jsx(n.code,{children:`backgroundItem`}),`, но с `,c.jsx(n.code,{children:`_rename: "bg"`}),` класс выйдет `,c.jsx(n.code,{children:`.component__bg`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_replace: string`}),` — Позволяет полностью заменить финальное имя или структуру через шаблонное регулярное выражение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_fullName: string`}),` — Жёстко задаёт полное название для CSS-класса/переменной, игнорируя древовидный контекст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_fullValue: string`}),` — Выводит значение "как есть", игнорируя парсинг чисел и пикселей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_default: any`}),` — Разрешает назначить базовое значение (fallback) для компонента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-структурой`,children:`Управление структурой`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_important: boolean`}),` — Добавляет спецификатор `,c.jsx(n.code,{children:`!important`}),` к правилу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_modification: boolean`}),` — Используется для обозначения свойств-модификаторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_drag: string`}),` — Перетаскивает (внедряет) этот узел в другое место дерева во время сборки. Полезно для алиасов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_dragSetting: boolean`}),` — Включает перенос (наследование) внутренних настроек узла в его дочерние элементы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_settingClone: boolean`}),` — Клонирует текущие настройки конфигурации и распространяет их на вложенные уровни.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_style: boolean`}),` — Принудительно генерирует инлайн-стиль вместо класса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_remove: boolean`}),` — Исключает данный узел из финальной генерации в SCSS/JS файлы.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};