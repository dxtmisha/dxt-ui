import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/3. Создание и управление компонентом`}),`
`,c.jsx(n.h1,{id:`создание-и-управление-компонентом`,children:`Создание и управление компонентом`}),`
`,c.jsxs(n.p,{children:[`Процесс разработки в системе `,c.jsx(n.strong,{children:`DXT UI`}),` максимально автоматизирован с помощью скриптов генерации кода. Основная идея заключается в том, что разработчик описывает метаданные компонента, а система сама создает и обновляет необходимые файлы (пропсы, стили, шаблоны).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
npm run ui [ComponentName]
`})}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`npm run ui`}),` — это основной инструмент для работы с компонентами. Она автоматически сканирует директории, находит новые или измененные папки и синхронизирует все связанные файлы (`,c.jsx(n.code,{children:`props.ts`}),`, `,c.jsx(n.code,{children:`styleToken.scss`}),`, `,c.jsx(n.code,{children:`.vue`}),`) на основе данных из `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Чтобы создать или обновить конкретный компонент, просто запустите команду после внесения изменений в его папку.`}),`
`,c.jsx(n.li,{children:`Чтобы полностью пересобрать библиотеку и обновить все экспорты, запустите команду без параметров.`}),`
`]}),`
`,c.jsx(n.h2,{id:`создание-нового-компонента`,children:`Создание нового компонента`}),`
`,c.jsx(n.p,{children:`Чтобы создать новый компонент "с нуля", выполните следующие шаги:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создайте директорию`}),`: В папке `,c.jsx(n.code,{children:`src/components/Ui/`}),` (или в вашем проекте) создайте новую папку с названием компонента (например, `,c.jsx(n.code,{children:`MyButton`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Запустите инициализацию`}),`: Выполните команду `,c.jsx(n.code,{children:`ui`}),` (или `,c.jsx(n.code,{children:`npm run ui`}),`). Скрипт автоматически обнаружит новую папку и создаст в ней необходимые файлы.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(n.p,{children:[`Система создаст файл `,c.jsx(n.code,{children:`properties.json`}),` с базовой структурой, а также все вспомогательные файлы (props, styles, vue).`]}),`
`,c.jsxs(n.ol,{start:`3`,children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Заполните свойства`}),`: Отредактируйте созданный файл `,c.jsx(n.code,{children:`properties.json`}),`, добавив модификаторы и токены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизируйте изменения`}),`: Снова запустите команду `,c.jsx(n.code,{children:`ui`}),`, чтобы обновить все связанные файлы на основе ваших изменений.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsx(n.h3,{id:`результат-генерации`,children:`Результат генерации`}),`
`,c.jsx(n.p,{children:`Система автоматически создаст следующие файлы на основе ваших метаданных и выбранного конструктора:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — типизированные свойства, расширяющие конструктор и определяющие значения по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleToken.scss`}),` — SCSS-токены и миксины.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignComponent.vue`}),` — основной Vue-компонент с логикой инициализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),`, `,c.jsx(n.code,{children:`wiki.ts`}),`, `,c.jsx(n.code,{children:`stories.ts`}),` — файлы экспорта, документации и историй.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-зависимостей-в-vue`,children:`Настройка зависимостей в Vue`}),`
`,c.jsxs(n.p,{children:[`В созданном `,c.jsx(n.code,{children:`.vue`}),` файле при инициализации класса `,c.jsx(n.code,{children:`Design`}),` (например, `,c.jsx(n.code,{children:`BarsDesign`}),`) вы можете передать объект `,c.jsx(n.code,{children:`components`}),`. Это позволяет подключить дочерние компоненты, которые требуются для работы текущего (например, иконки или индикаторы загрузки).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Подключайте только те компоненты, которые действительно используются. Если какой-то зависимый компонент (например, `,c.jsx(n.code,{children:`ripple`}),`) не нужен в вашей реализации, его можно просто не указывать в объекте.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Для управления свойствами дочерних компонентов используйте параметр `,c.jsx(n.code,{children:`compMod`}),`. Это позволяет передавать значения по умолчанию для пропсов внутренних элементов (например, установить размер или стиль кнопки внутри панели навигации).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const design = new BarsDesign('my.bars', props, {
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
`,c.jsx(n.h3,{id:`работа-с-props-и-значениями-по-умолчанию`,children:`Работа с Props и значениями по умолчанию`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`props.ts`}),` содержит объект `,c.jsx(n.code,{children:`defaults`}),`, который объединяет стандартные значения из конструктора и специфичные для вашего компонента настройки.`]}),`
`,c.jsxs(n.p,{children:[`Пример в файле `,c.jsx(n.code,{children:`props.ts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`export const defaults: object = {
  ...defaultsBars,
  iconBack: 'arrow_back',
  paddingByIndent: true
}
`})}),`
`,c.jsx(n.h2,{id:`обновление-компонента`,children:`Обновление компонента`}),`
`,c.jsxs(n.p,{children:[`Если вам нужно изменить свойства компонента (добавить модификатор, изменить токен или CSS-значение), следуйте правилу `,c.jsx(n.strong,{children:`"Source of Truth"`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Отредактируйте файл `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Повторно запустите команду:`,`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui MyButton
`})}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Скрипт автоматически обновит `,c.jsx(n.code,{children:`props.ts`}),` (добавит новые типы), `,c.jsx(n.code,{children:`styleToken.scss`}),` (обновит переменные) и шаблоны, сохраняя при этом целостность архитектуры.`]}),`
`,c.jsx(n.h2,{id:`пересборка-всей-библиотеки`,children:`Пересборка всей библиотеки`}),`
`,c.jsxs(n.p,{children:[`Когда вы работаете сразу над несколькими компонентами или хотите обновить глобальные экспорты библиотеки (media, plugins, types), используйте команду `,c.jsx(n.code,{children:`ui`}),` без аргументов:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};