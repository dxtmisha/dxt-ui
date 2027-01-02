import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/3. Создание пакетов`}),`
`,c.jsx(t.h1,{id:`создание-и-инициализация-пакетов-монорепозитория`,children:`Создание и инициализация пакетов монорепозитория`}),`
`,c.jsxs(t.p,{children:[`В дизайн-системе `,c.jsx(t.strong,{children:`DXT UI`}),` процесс создания новых пакетов и библиотек в монорепозитории полностью автоматизирован с помощью утилиты `,c.jsx(t.code,{children:`dxt-package`}),`. Разработчику больше не нужно вручную настраивать сборочные конфигурации, прописывать TypeScript-конфиги, формировать `,c.jsx(t.code,{children:`package.json`}),` или подключать новый модуль к Storybook.`]}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-package`}),` (исполняемый файл `,c.jsx(t.code,{children:`bin/design-package.ts`}),`, класс `,c.jsx(t.code,{children:`PackageInit`}),`) сканирует монорепозиторий на наличие пустых директорий и за секунду разворачивает готовое изолированное рабочее пространство со всеми необходимыми файлами и интеграциями.`]}),`
`,c.jsx(t.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(t.h3,{id:`1-эталонное-окружение-с-нуля-zero-boilerplate`,children:`1. Эталонное окружение с нуля (Zero Boilerplate)`}),`
`,c.jsxs(t.p,{children:[`Вместо ручного создания десятков конфигурационных файлов разработчик создает только одну пустую папку в `,c.jsx(t.code,{children:`packages/`}),`. Утилита автоматически генерирует полную инфраструктуру: TypeScript, Vite, ESLint/Prettier-совместимые настройки, скрипты сборки, тестирования и публикации.`]}),`
`,c.jsx(t.h3,{id:`2-автоматическая-интеграция-в-storybook`,children:`2. Автоматическая интеграция в Storybook`}),`
`,c.jsxs(t.p,{children:[`При создании пакета скрипт автоматически обновляет конфигурацию `,c.jsx(t.code,{children:`.storybook/main.ts`}),` в `,c.jsx(t.code,{children:`packages/storybook`}),`, добавляя пути к MDX-документации и историям нового пакета. Истории и документация становятся доступны сразу без ручной правки настроек.`]}),`
`,c.jsx(t.h3,{id:`3-готовая-интеграция-с-ии-и-стандартами-типизации`,children:`3. Готовая интеграция с ИИ и стандартами типизации`}),`
`,c.jsxs(t.p,{children:[`Каждый новый пакет сразу содержит структуру `,c.jsx(t.code,{children:`ai-resources/`}),`, системные файлы `,c.jsx(t.code,{children:`ai-prompt.md`}),` и `,c.jsx(t.code,{children:`ai-memory.md`}),`, а также эталонную точку входа `,c.jsx(t.code,{children:`src/library.ts`}),` со строгой типизацией.`]}),`
`,c.jsx(t.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(t.h3,{id:`шаг-1-создайте-пустую-папку-для-пакета`,children:`Шаг 1. Создайте пустую папку для пакета`}),`
`,c.jsxs(t.p,{children:[`В директории `,c.jsx(t.code,{children:`packages/`}),` создайте новую пустую папку с именем будущего пакета в kebab-case (например, `,c.jsx(t.code,{children:`media-player`}),` или `,c.jsx(t.code,{children:`notifications`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`mkdir packages/media-player
`})}),`
`,c.jsx(t.h3,{id:`шаг-2-запустите-команду-генерации-пакета`,children:`Шаг 2. Запустите команду генерации пакета`}),`
`,c.jsxs(t.p,{children:[`Выполните команду `,c.jsx(t.code,{children:`dxt-package`}),` в терминале:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsx(t.p,{children:`Генератор автоматически обнаружит пустую папку и создаст в ней полный комплект файлов:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Initializing package of type: library with templates: undefined
Package init in: packages/media-player
Update storybook...
`})}),`
`,c.jsx(t.h3,{id:`шаг-3-изучите-сгенерированную-структуру`,children:`Шаг 3. Изучите сгенерированную структуру`}),`
`,c.jsx(t.p,{children:`Внутри новой папки будет развернута полноценная среда пакета:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`packages/media-player/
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
`,c.jsx(t.h3,{id:`шаг-4-дополнительные-опции-команды-типы-пакетов-и-шаблоны`,children:`Шаг 4. Дополнительные опции команды (типы пакетов и шаблоны)`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-package`}),` поддерживает гибкие опции командной строки:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`По умолчанию (библиотека TypeScript)`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Указание типа пакета (например, vue)`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Передача пользовательских шаблонов`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Указание нестандартной базовой директории`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --dir custom-packages
`})}),`
`,c.jsx(t.p,{children:`Доступные опции:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--type`}),` (`,c.jsx(t.code,{children:`-t`}),`): Тип шаблона пакета. По умолчанию `,c.jsx(t.code,{children:`library`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--templates`}),`: Директория с шаблонами пакетов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`): Целевая директория пакетов. По умолчанию `,c.jsx(t.code,{children:`packages`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-package --help`}),`, чтобы вывести полный список доступных опций.`]}),`
`,c.jsx(t.h2,{id:`автоматические-интеграции-пакета`,children:`Автоматические интеграции пакета`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Storybook (`,c.jsx(t.code,{children:`.storybook/main.ts`}),`)`]}),`: Скрипт проверяет наличие Storybook и добавляет паттерны `,c.jsx(t.code,{children:"../../${name}/src/**/*.mdx"}),` и `,c.jsx(t.code,{children:"../../${name}/src/**/*.stories.@(js|jsx|mjs|ts|tsx)"}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Имя пакета и префикс`}),`: Автоматически генерируется полное имя пакета вида `,c.jsx(t.code,{children:`@dxtmisha/<name>`}),` на основе конфигурации проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Стандартные скрипты `,c.jsx(t.code,{children:`package.json`})]}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"dev"`}),`: Запуск локального сервера разработки Vite.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"build"`}),`: Компиляция библиотеки (`,c.jsx(t.code,{children:`vite build`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"test"`}),`: Запуск тестов через Vitest.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"prepublishOnly"`}),`: Автоматическая пересборка перед публикацией.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"publish-to-npm"`}),`: Публикация в публичный реестр npm (`,c.jsx(t.code,{children:`npm publish --access public`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`преимущества-перед-ручным-созданием`,children:`Преимущества перед ручным созданием`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мгновенный старт`}),`: Создание готовой рабочей среды пакета занимает менее секунды.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`100% архитектурная точность`}),`: Исключены ошибки конфигурации Vite, TypeScript и забытые экспорты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сквозная связность монорепозитория`}),`: Автоматическая регистрация в Storybook и единые стандарты версионирования.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};