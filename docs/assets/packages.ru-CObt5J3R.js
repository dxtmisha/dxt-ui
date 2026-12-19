import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/3. Создание пакетов`}),`
`,c.jsx(n.h1,{id:`создание-и-инициализация-пакетов-монорепозитория`,children:`Создание и инициализация пакетов монорепозитория`}),`
`,c.jsxs(n.p,{children:[`В дизайн-системе `,c.jsx(n.strong,{children:`DXT UI`}),` процесс создания новых пакетов и библиотек в монорепозитории полностью автоматизирован с помощью утилиты `,c.jsx(n.code,{children:`dxt-package`}),`. Разработчику больше не нужно вручную настраивать сборочные конфигурации, прописывать TypeScript-конфиги, формировать `,c.jsx(n.code,{children:`package.json`}),` или подключать новый модуль к Storybook.`]}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-package`}),` (исполняемый файл `,c.jsx(n.code,{children:`bin/design-package.ts`}),`, класс `,c.jsx(n.code,{children:`PackageInit`}),`) сканирует монорепозиторий на наличие пустых директорий и за секунду разворачивает готовое изолированное рабочее пространство со всеми необходимыми файлами и интеграциями.`]}),`
`,c.jsx(n.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(n.h3,{id:`1-эталонное-окружение-с-нуля-zero-boilerplate`,children:`1. Эталонное окружение с нуля (Zero Boilerplate)`}),`
`,c.jsxs(n.p,{children:[`Вместо ручного создания десятков конфигурационных файлов разработчик создает только одну пустую папку в `,c.jsx(n.code,{children:`packages/`}),`. Утилита автоматически генерирует полную инфраструктуру: TypeScript, Vite, ESLint/Prettier-совместимые настройки, скрипты сборки, тестирования и публикации.`]}),`
`,c.jsx(n.h3,{id:`2-автоматическая-интеграция-в-storybook`,children:`2. Автоматическая интеграция в Storybook`}),`
`,c.jsxs(n.p,{children:[`При создании пакета скрипт автоматически обновляет конфигурацию `,c.jsx(n.code,{children:`.storybook/main.ts`}),` в `,c.jsx(n.code,{children:`packages/storybook`}),`, добавляя пути к MDX-документации и историям нового пакета. Истории и документация становятся доступны сразу без ручной правки настроек.`]}),`
`,c.jsx(n.h3,{id:`3-готовая-интеграция-с-ии-и-стандартами-типизации`,children:`3. Готовая интеграция с ИИ и стандартами типизации`}),`
`,c.jsxs(n.p,{children:[`Каждый новый пакет сразу содержит структуру `,c.jsx(n.code,{children:`ai-resources/`}),`, системные файлы `,c.jsx(n.code,{children:`ai-prompt.md`}),` и `,c.jsx(n.code,{children:`ai-memory.md`}),`, а также эталонную точку входа `,c.jsx(n.code,{children:`src/library.ts`}),` со строгой типизацией.`]}),`
`,c.jsx(n.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(n.h3,{id:`шаг-1-создайте-пустую-папку-для-пакета`,children:`Шаг 1. Создайте пустую папку для пакета`}),`
`,c.jsxs(n.p,{children:[`В директории `,c.jsx(n.code,{children:`packages/`}),` создайте новую пустую папку с именем будущего пакета в kebab-case (например, `,c.jsx(n.code,{children:`media-player`}),` или `,c.jsx(n.code,{children:`notifications`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`mkdir packages/media-player
`})}),`
`,c.jsx(n.h3,{id:`шаг-2-запустите-команду-генерации-пакета`,children:`Шаг 2. Запустите команду генерации пакета`}),`
`,c.jsxs(n.p,{children:[`Выполните команду `,c.jsx(n.code,{children:`dxt-package`}),` в терминале:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsx(n.p,{children:`Генератор автоматически обнаружит пустую папку и создаст в ней полный комплект файлов:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Initializing package of type: library with templates: undefined
Package init in: packages/media-player
Update storybook...
`})}),`
`,c.jsx(n.h3,{id:`шаг-3-изучите-сгенерированную-структуру`,children:`Шаг 3. Изучите сгенерированную структуру`}),`
`,c.jsx(n.p,{children:`Внутри новой папки будет развернута полноценная среда пакета:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`packages/media-player/
├── package.json               # Манифест с зависимостями, скриптами сборки и экспортами
├── tsconfig.json              # Базовая конфигурация TypeScript
├── tsconfig.app.json          # Настройки сборщика приложения
├── tsconfig.node.json         # Настройки Node.js окружения
├── vite.config.ts             # Конфигурация сборки библиотеки Vite
├── .gitignore                 # Изоляция локальных файлов и артефактов сборки
├── README.md                  # Документация пакета
├── LICENSE                    # Лицензия проекта (MIT)
├── CHANGELOG.md               # История изменений и версий
├── ai-prompt.md               # Системный контекст пакета для ИИ
├── ai-memory.md               # Локальная память ИИ-ассистента
├── src/
│   ├── library.ts             # Главная точка входа и barrel-экспорт
│   ├── config.ts              # Конфигурация и константы пакета
│   └── types.ts               # Типы и интерфейсы
`})}),`
`,c.jsx(n.h3,{id:`шаг-4-дополнительные-опции-команды-типы-пакетов-и-шаблоны`,children:`Шаг 4. Дополнительные опции команды (типы пакетов и шаблоны)`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-package`}),` поддерживает гибкие опции командной строки:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`По умолчанию (библиотека TypeScript)`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Указание типа пакета (например, vue)`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Передача пользовательских шаблонов`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Указание нестандартной базовой директории`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --dir custom-packages
`})}),`
`,c.jsx(n.p,{children:`Доступные опции:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--type`}),` (`,c.jsx(n.code,{children:`-t`}),`): Тип шаблона пакета. По умолчанию `,c.jsx(n.code,{children:`library`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--templates`}),`: Директория с шаблонами пакетов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`): Целевая директория пакетов. По умолчанию `,c.jsx(n.code,{children:`packages`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-package --help`}),`, чтобы вывести полный список доступных опций.`]}),`
`,c.jsx(n.h2,{id:`автоматические-интеграции-пакета`,children:`Автоматические интеграции пакета`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Storybook (`,c.jsx(n.code,{children:`.storybook/main.ts`}),`)`]}),`: Скрипт проверяет наличие Storybook и добавляет паттерны `,c.jsx(n.code,{children:"../../${name}/src/**/*.mdx"}),` и `,c.jsx(n.code,{children:"../../${name}/src/**/*.stories.@(js|jsx|mjs|ts|tsx)"}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Имя пакета и префикс`}),`: Автоматически генерируется полное имя пакета вида `,c.jsx(n.code,{children:`@dxtmisha/<name>`}),` на основе конфигурации проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Стандартные скрипты `,c.jsx(n.code,{children:`package.json`})]}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"dev"`}),`: Запуск локального сервера разработки Vite.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"build"`}),`: Компиляция библиотеки (`,c.jsx(n.code,{children:`vite build`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"test"`}),`: Запуск тестов через Vitest.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"prepublishOnly"`}),`: Автоматическая пересборка перед публикацией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"publish-to-npm"`}),`: Публикация в публичный реестр npm (`,c.jsx(n.code,{children:`npm publish --access public`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`преимущества-перед-ручным-созданием`,children:`Преимущества перед ручным созданием`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мгновенный старт`}),`: Создание готовой рабочей среды пакета занимает менее секунды.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`100% архитектурная точность`}),`: Исключены ошибки конфигурации Vite, TypeScript и забытые экспорты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сквозная связность монорепозитория`}),`: Автоматическая регистрация в Storybook и единые стандарты версионирования.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};