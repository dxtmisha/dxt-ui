import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-build-publish-packages - Публикация пакетов`}),`
`,c.jsx(t.h1,{id:`dxt-build-publish-packages`,children:`dxt-build-publish-packages`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` обеспечивает автоматическую инкрементальную публикацию npm-пакетов в рабочем пространстве монорепозитория. Инструмент использует класс `,c.jsx(t.code,{children:`BuildPublishPackages`}),` и обертку `,c.jsx(t.code,{children:`PackageFile`}),` для сканирования директорий пакетов, проверки обновлений версий через локальный лог-кэш и публикации новых релизов в реестр npm.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Обнаруживает активные директории пакетов внутри папки `,c.jsx(t.code,{children:`/packages/`}),`, содержащие корректный файл `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальное кэширование на основе версий`}),`: Избегает избыточных повторных публикаций благодаря ведению локального кэша в файле `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`. Публикация пакета запускается только в том случае, если его версия в `,c.jsx(t.code,{children:`package.json`}),` изменилась по сравнению с сохраненной в кэше.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальный выбор скриптов публикации`}),`: Автоматически выполняет скрипт `,c.jsx(t.code,{children:`"publish-to-npm"`}),`, если он определен в `,c.jsx(t.code,{children:`package.json`}),`, с переходом на стандартную команду `,c.jsx(t.code,{children:`npm publish --access public`}),`, если кастомный скрипт отсутствует.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация базовых версий`}),`: Автоматически регистрирует существующие пакеты при первом запуске, если они отсутствуют в лог-кэше.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Исключение из публикации`}),`: Автоматически пропускает пакеты, помеченные как приватные (`,c.jsx(t.code,{children:`"private": true`}),` в `,c.jsx(t.code,{children:`package.json`}),`) или содержащие свойство `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прозрачный вывод процесса`}),`: Логирует подробный вывод stdout и stderr процесса публикации в консоль в реальном времени.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(t.p,{children:`Процесс публикации пакетов выполняет следующий пошаговый алгоритм:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирование и загрузка кэша`}),`: Класс `,c.jsx(t.code,{children:`BuildPublishPackages`}),` считывает файл кэша публикаций `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),` и сканирует рабочую директорию пакетов (`,c.jsx(t.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация пакетов`}),`: Для каждой папки создается обертка `,c.jsx(t.code,{children:`PackageFile`}),`. Отфильтровываются папки без `,c.jsx(t.code,{children:`package.json`}),`, а также пакеты с `,c.jsx(t.code,{children:`"private": true`}),` или `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка состояния публикации`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Первичная регистрация`}),`: Если пакет отсутствует в лог-кэше (`,c.jsx(t.code,{children:`this.log[name] === undefined`}),`), его текущая версия вносится в кэш без вызова команды публикации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обновление версии`}),`: Если пакет уже зарегистрирован в логе и его версия в `,c.jsx(t.code,{children:`package.json`}),` отличается от кэшированной (`,c.jsx(t.code,{children:`isUpdate`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Если существует скрипт `,c.jsx(t.code,{children:`"publish-to-npm"`}),`, выполняется команда `,c.jsx(t.code,{children:`npm run publish-to-npm`}),`.`]}),`
`,c.jsxs(t.li,{children:[`В противном случае выполняется команда `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация логов`}),`: При успешном завершении публикации новая версия пакета фиксируется в оперативной памяти.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение кэша`}),`: Если один или несколько пакетов были зарегистрированы или опубликованы (`,c.jsx(t.code,{children:`changed > 0`}),`), обновленный кэш сохраняется на диск в `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`. Если изменений не было, выводится сообщение `,c.jsx(t.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.p,{children:`Запустите команду публикации через CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsxs(t.p,{children:[`Либо добавьте вызов в скрипты `,c.jsx(t.code,{children:`package.json`}),` корневого репозитория:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "publish:packages": "dxt-build-publish-packages"
  }
}
`})}),`
`,c.jsx(t.h2,{id:`дополнительная-информация`,children:`Дополнительная информация`}),`
`,c.jsxs(t.h3,{id:`файл-кэширования-логов-ui-publishlogjson`,children:[`Файл кэширования логов (`,c.jsx(t.code,{children:`ui-publish.log.json`}),`)`]}),`
`,c.jsx(t.p,{children:`Локальный кэш версий хранится по пути:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`./logs/ui-publish.log.json
`})}),`
`,c.jsxs(t.p,{children:[`Если вы хотите принудительно переопубликовать все пакеты независимо от их текущих версий, вы можете удалить этот файл или очистить его содержимое до `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.h3,{id:`исключение-пакетов-из-публикации`,children:`Исключение пакетов из публикации`}),`
`,c.jsxs(t.p,{children:[`Если вы хотите, чтобы публикатор игнорировал конкретный пакет, добавьте одно из следующих свойств в его файл `,c.jsx(t.code,{children:`package.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "private": true
}
`})}),`
`,c.jsx(t.p,{children:`или:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ui-no-publish": true
}
`})}),`
`,c.jsx(t.h3,{id:`кастомная-команда-публикации`,children:`Кастомная команда публикации`}),`
`,c.jsxs(t.p,{children:[`Вы можете настроить специализированный скрипт публикации в секции `,c.jsx(t.code,{children:`scripts`}),` файла `,c.jsx(t.code,{children:`package.json`}),` конкретного пакета:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "publish-to-npm": "npm publish --access public --tag next"
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};