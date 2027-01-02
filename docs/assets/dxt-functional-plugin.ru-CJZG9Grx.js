import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/1. Инициализация плагина`}),`
`,c.jsx(t.h1,{id:`единая-инициализация-плагина-dxtfunctionalplugin`,children:`Единая инициализация плагина (dxtFunctionalPlugin)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtFunctionalPlugin`}),` — это плагин для Vue 3, который берет на себя всю рутину по централизованной настройке и пакетной инициализации базовых сервисов (`,c.jsx(t.code,{children:`Api`}),`, `,c.jsx(t.code,{children:`Translate`}),`, `,c.jsx(t.code,{children:`Icons`}),`, `,c.jsx(t.code,{children:`Meta`}),`) в вашем приложении.`]}),`
`,c.jsx(t.p,{children:`Вместо того чтобы вручную импортировать каждый сервис и настраивать их по отдельности, вы передаете единый конфигурационный объект при старте приложения.`}),`
`,c.jsx(t.h2,{id:`быстрый-старт-установка`,children:`Быстрый старт (Установка)`}),`
`,c.jsxs(t.p,{children:[`В вашем основном файле конфигурации приложения (`,c.jsx(t.code,{children:`main.ts`}),`), вызовите метод `,c.jsx(t.code,{children:`app.use()`}),`, передав туда плагин и ваши опции. `,c.jsxs(t.strong,{children:[`Обязательно сделайте это до монтирования приложения (`,c.jsx(t.code,{children:`app.mount`}),`).`]})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/main.ts
import { createApp } from 'vue'
import { dxtFunctionalPlugin, type FunctionalPluginOptions } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Подготавливаем конфигурацию
const functionalOptions: FunctionalPluginOptions = {
  // Настройка API-клиента (базовый URL)
  api: { urlRoot: 'https://api.example.com' },
  // Суффикс, который будет добавляться ко всем <title> страниц
  metaSuffix: ' | Мое приложение',
  // Передача роутера для работы навигации внутри сервисов
  router,
  // Причины ошибок для центра ошибок
  errorCauses: [
    { code: 'access_denied', message: 'Доступ ограничен' }
  ],
  // Обработчики ошибок
  errorHandlers: [
    {
      group: 'auth',
      handlers: [
        (cause) => console.error('Ошибка авторизации:', cause.message)
      ]
    }
  ]
}

// Подключаем функциональный плагин
app.use(dxtFunctionalPlugin, functionalOptions)

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`что-делает-плагин-под-капотом`,children:`Что делает плагин под капотом?`}),`
`,c.jsxs(t.p,{children:[`При вызове `,c.jsx(t.code,{children:`app.use(dxtFunctionalPlugin)`}),` происходят следующие шаги:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инициализация `,c.jsx(t.code,{children:`Api`})]}),`: Настраивает базовый URL, заголовки по умолчанию и логику перехватов (hook-и) через `,c.jsx(t.code,{children:`Api.setConfig()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инициализация `,c.jsx(t.code,{children:`Translate`})]}),`: Устанавливает конфигурацию для локализации и загрузки текстов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инициализация `,c.jsx(t.code,{children:`Icons`})]}),`: Запускает конфигурацию глобального реестра иконок (SVG).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инициализация `,c.jsx(t.code,{children:`Meta`})]}),`: Автоматически прописывает суффикс вкладки браузера (через `,c.jsx(t.code,{children:`useMeta().setSuffix()`}),`), если он был передан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с Vue Router`}),`: Глобально регистрирует объект роутера в памяти библиотеки (`,c.jsx(t.code,{children:`RouterItemRef`}),`), чтобы другие функциональные сервисы имели доступ к навигации даже за пределами компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Настройка `,c.jsx(t.code,{children:`ErrorCenter`})]}),`: Настраивает предопределенный список причин ошибок (`,c.jsx(t.code,{children:`ErrorCenter.addList`}),`) и регистрирует обработчики (`,c.jsx(t.code,{children:`ErrorCenter.addHandlerList`}),`) в едином хранилище.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Регистрация компонентов в `,c.jsx(t.code,{children:`ComponentStorage`})]}),`: Добавляет переданный массив `,c.jsx(t.code,{children:`components`}),` со свойствами по умолчанию через `,c.jsx(t.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Запуск `,c.jsx(t.code,{children:`executeUseGlobalInit()`})]}),`: Автоматически триггерит инициализацию абсолютно всех глобальных синглтонов на базе `,c.jsx(t.code,{children:`executeUseGlobal`}),`. Заботиться о ручном вызове больше не нужно!`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конфигурация-сервисов`,children:`Конфигурация сервисов`}),`
`,c.jsxs(t.p,{children:[`В `,c.jsx(t.code,{children:`FunctionalPluginOptions`}),` вы указываете только те сервисы, которые вам действительно необходимы. Например, если в вашем проекте нет переводов (`,c.jsx(t.code,{children:`Translate`}),`), вы просто не передаете соответствующий ключ в опции.`]}),`
`,c.jsx(t.h3,{id:`пример-расширенной-настройки-api`,children:`Пример расширенной настройки Api:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options: FunctionalPluginOptions = {
  api: {
    urlRoot: 'https://api.my-crm.com',
    headers: {
      'Content-Type': 'application/json'
    },
    // Хук, вызываемый ПЕРЕД каждым запросом (например, для добавления токена)
    preparation: async (fetchObj) => {
      fetchObj.request.headers['Authorization'] = \`Bearer \${myToken}\`
    },
    // Хук, вызываемый ПОСЛЕ каждого запроса (обработка глобальных ошибок)
    end: async (response, fetchObj) => {
      if (response.status === 401) {
        // разлогинить пользователя
      }
      return undefined
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};