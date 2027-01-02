import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/6. Публикация пакетов`}),`
`,c.jsx(t.h1,{id:`публикация-пакетов-в-реестр-npm`,children:`Публикация пакетов в реестр npm`}),`
`,c.jsxs(t.p,{children:[`В дизайн-системе `,c.jsx(t.strong,{children:`DXT UI`}),` процесс дистрибуции и релиза пакетов монорепозитория в реестр npm полностью автоматизирован с помощью утилиты `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),`. Разработчику больше не нужно вручную проверять опубликованные версии на npm, поочередно заходить в каждый каталог или опасаться конфликтов версий.`]}),`
`,c.jsx(t.p,{children:`Инструмент автоматически сканирует директорию пакетов, асинхронно сверяет текущие версии с публичным реестром npm и безопасно публикует только обновленные модули.`}),`
`,c.jsx(t.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(t.h3,{id:`1-автоматический-дифференциальный-анализ-реестра-npm`,children:`1. Автоматический дифференциальный анализ реестра npm`}),`
`,c.jsxs(t.p,{children:[`Перед публикацией команда `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` выполняет сетевой запрос `,c.jsx(t.code,{children:`npm view <package> version`}),` для каждого пакета. Публикуются исключительно те пакеты, локальная версия которых новее версии в реестре npm, либо пакеты, которые публикуются впервые.`]}),`
`,c.jsx(t.h3,{id:`2-защита-от-конфликтов-и-ошибок-zero-conflicts`,children:`2. Защита от конфликтов и ошибок (Zero Conflicts)`}),`
`,c.jsxs(t.p,{children:[`Утилита предотвращает возникновение ошибок `,c.jsx(t.code,{children:`E403`}),` / `,c.jsx(t.code,{children:`E409`}),` (Cannot publish over existing version), полностью исключая попытки повторной публикации неизмененных пакетов.`]}),`
`,c.jsx(t.h3,{id:`3-автоматическая-изоляция-приватных-и-служебных-пакетов`,children:`3. Автоматическая изоляция приватных и служебных пакетов`}),`
`,c.jsxs(t.p,{children:[`Оркестратор автоматически игнорирует приватные пакеты (`,c.jsx(t.code,{children:`"private": true`}),`) и пакеты со специальным флагом `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsx(t.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(t.h3,{id:`шаг-1-настройте-конфигурацию-packagejson`,children:`Шаг 1. Настройте конфигурацию package.json`}),`
`,c.jsxs(t.p,{children:[`В файле `,c.jsx(t.code,{children:`package.json`}),` пакета убедитесь, что имя пакета, версия и скрипт публикации настроены корректно:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.1",
  "scripts": {
    "publish-to-npm": "npm publish --access public"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`шаг-2-обновите-версию-пакета-bump-version`,children:`Шаг 2. Обновите версию пакета (Bump Version)`}),`
`,c.jsxs(t.p,{children:[`Когда изменения в коде готовы к релизу, увеличьте номер версии в `,c.jsx(t.code,{children:`package.json`}),` нужного пакета (например, с `,c.jsx(t.code,{children:`1.0.0`}),` до `,c.jsx(t.code,{children:`1.0.1`}),`).`]}),`
`,c.jsx(t.h3,{id:`шаг-3-запустите-команду-публикации`,children:`Шаг 3. Запустите команду публикации`}),`
`,c.jsxs(t.p,{children:[`Выполните команду `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` в терминале из корня монорепозитория:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsx(t.p,{children:`Скрипт выполнит аудит реестра npm и опубликует обновленные пакеты:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages changed: 1
`})}),`
`,c.jsx(t.p,{children:`Если все пакеты в монорепозитории уже соответствуют версиям в npm, публикация не будет производиться:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages - no changes
`})}),`
`,c.jsx(t.h2,{id:`конфигурационные-флаги-packagejson`,children:`Конфигурационные флаги package.json`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-no-publish`}),` (boolean)`]}),`: Если установлено в `,c.jsx(t.code,{children:`true`}),`, пакет будет полностью исключен из процесса публикации, даже если его версия отличается от реестра.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`private`}),` (boolean)`]}),`: Приватные пакеты автоматически пропускаются публикатором.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`publish-to-npm`}),` (script)`]}),`: Если в секции `,c.jsx(t.code,{children:`scripts`}),` определена команда `,c.jsx(t.code,{children:`publish-to-npm`}),`, оркестратор выполнит `,c.jsx(t.code,{children:`npm run publish-to-npm`}),`. В противном случае используется системная команда по умолчанию `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`преимущества-перед-ручной-публикацией`,children:`Преимущества перед ручной публикацией`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность релиза`}),`: Исключен человеческий фактор и ошибки публикации не тех пакетов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Массовая публикация в один клик`}),`: Возможность выпустить обновление для десятков пакетов одной командой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с CI/CD`}),`: Идеально подходит для автоматических пайплайнов релизов при слиянии в основную ветку.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};