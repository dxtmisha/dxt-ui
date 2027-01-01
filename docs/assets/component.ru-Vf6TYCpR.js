import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/3. Создание и управление компонентом`}),`
`,c.jsx(t.h1,{id:`создание-и-управление-компонентом`,children:`Создание и управление компонентом`}),`
`,c.jsxs(t.p,{children:[`Процесс разработки в системе `,c.jsx(t.strong,{children:`DXT UI`}),` максимально автоматизирован с помощью скриптов генерации кода. Основная идея заключается в том, что разработчик описывает метаданные компонента, а система сама создает и обновляет необходимые файлы (пропсы, стили, шаблоны).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
npm run ui [ComponentName]
`})}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`npm run ui`}),` — это основной инструмент для работы с компонентами. Она автоматически сканирует директории, находит новые или измененные папки и синхронизирует все связанные файлы (`,c.jsx(t.code,{children:`props.ts`}),`, `,c.jsx(t.code,{children:`styleToken.scss`}),`, `,c.jsx(t.code,{children:`.vue`}),`) на основе данных из `,c.jsx(t.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Чтобы создать или обновить конкретный компонент, просто запустите команду после внесения изменений в его папку.`}),`
`,c.jsx(t.li,{children:`Чтобы полностью пересобрать библиотеку и обновить все экспорты, запустите команду без параметров.`}),`
`]}),`
`,c.jsx(t.h2,{id:`создание-нового-компонента`,children:`Создание нового компонента`}),`
`,c.jsx(t.p,{children:`Чтобы создать новый компонент "с нуля", выполните следующие шаги:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создайте директорию`}),`: В папке `,c.jsx(t.code,{children:`src/components/Ui/`}),` (или в вашем проекте) создайте новую папку с названием компонента (например, `,c.jsx(t.code,{children:`MyButton`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Запустите инициализацию`}),`: Выполните команду `,c.jsx(t.code,{children:`ui`}),` (или `,c.jsx(t.code,{children:`npm run ui`}),`). Скрипт автоматически обнаружит новую папку и создаст в ней необходимые файлы.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(t.p,{children:[`Система создаст файл `,c.jsx(t.code,{children:`properties.json`}),` с базовой структурой, а также все вспомогательные файлы (props, styles, vue).`]}),`
`,c.jsxs(t.ol,{start:`3`,children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Заполните свойства`}),`: Отредактируйте созданный файл `,c.jsx(t.code,{children:`properties.json`}),`, добавив модификаторы и токены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизируйте изменения`}),`: Снова запустите команду `,c.jsx(t.code,{children:`ui`}),`, чтобы обновить все связанные файлы на основе ваших изменений.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsx(t.h3,{id:`результат-генерации`,children:`Результат генерации`}),`
`,c.jsx(t.p,{children:`Система автоматически создаст следующие файлы на основе ваших метаданных и выбранного конструктора:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),` — типизированные свойства, расширяющие конструктор и определяющие значения по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleToken.scss`}),` — SCSS-токены и миксины.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignComponent.vue`}),` — основной Vue-компонент с логикой инициализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),`, `,c.jsx(t.code,{children:`wiki.ts`}),`, `,c.jsx(t.code,{children:`stories.ts`}),` — файлы экспорта, документации и историй.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-зависимостей-в-vue`,children:`Настройка зависимостей в Vue`}),`
`,c.jsxs(t.p,{children:[`В созданном `,c.jsx(t.code,{children:`.vue`}),` файле при инициализации класса `,c.jsx(t.code,{children:`Design`}),` (например, `,c.jsx(t.code,{children:`BarsDesign`}),`) вы можете передать объект `,c.jsx(t.code,{children:`components`}),`. Это позволяет подключить дочерние компоненты, которые требуются для работы текущего (например, иконки или индикаторы загрузки).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Подключайте только те компоненты, которые действительно используются. Если какой-то зависимый компонент (например, `,c.jsx(t.code,{children:`ripple`}),`) не нужен в вашей реализации, его можно просто не указывать в объекте.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Для управления свойствами дочерних компонентов используйте параметр `,c.jsx(t.code,{children:`compMod`}),`. Это позволяет передавать значения по умолчанию для пропсов внутренних элементов (например, установить размер или стиль кнопки внутри панели навигации).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const design = new BarsDesign('my.bars', props, {
  emits,
  classes: classesToken,
  components: {
    button: MyButton
  },
  compMod: {
    button: {
      text: true,
      size: 'xs',
      inverse: true
    }
  }
})
`})}),`
`,c.jsx(t.h3,{id:`работа-с-props-и-значениями-по-умолчанию`,children:`Работа с Props и значениями по умолчанию`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`props.ts`}),` содержит объект `,c.jsx(t.code,{children:`defaults`}),`, который объединяет стандартные значения из конструктора и специфичные для вашего компонента настройки.`]}),`
`,c.jsxs(t.p,{children:[`Пример в файле `,c.jsx(t.code,{children:`props.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`export const defaults: object = {
  ...defaultsBars,
  iconBack: 'arrow_back',
  paddingByIndent: true
}
`})}),`
`,c.jsx(t.h2,{id:`обновление-компонента`,children:`Обновление компонента`}),`
`,c.jsxs(t.p,{children:[`Если вам нужно изменить свойства компонента (добавить модификатор, изменить токен или CSS-значение), следуйте правилу `,c.jsx(t.strong,{children:`"Source of Truth"`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Отредактируйте файл `,c.jsx(t.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Повторно запустите команду:`,`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui MyButton
`})}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Скрипт автоматически обновит `,c.jsx(t.code,{children:`props.ts`}),` (добавит новые типы), `,c.jsx(t.code,{children:`styleToken.scss`}),` (обновит переменные) и шаблоны, сохраняя при этом целостность архитектуры.`]}),`
`,c.jsx(t.h2,{id:`пересборка-всей-библиотеки`,children:`Пересборка всей библиотеки`}),`
`,c.jsxs(t.p,{children:[`Когда вы работаете сразу над несколькими компонентами или хотите обновить глобальные экспорты библиотеки (media, plugins, types), используйте команду `,c.jsx(t.code,{children:`ui`}),` без аргументов:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};