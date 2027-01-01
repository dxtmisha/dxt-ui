import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/3. Управляемые синглтоны`}),`
`,c.jsx(t.h1,{id:`управляемые-синглтоны-executeuse`,children:`Управляемые синглтоны (executeUse)`}),`
`,c.jsxs(t.p,{children:[`Функция `,c.jsx(t.strong,{children:`executeUse`}),` — это продвинутая фабрика для создания управляемых синглтонов в экосистеме `,c.jsx(t.strong,{children:`Vue 3`}),`. Она решает проблему инициализации и переиспользования реактивных состояний, глобальных сервисов (например, мета-тегов) или компонентов, предоставляя гибкий контроль над контекстом выполнения (глобальный, локальный или через `,c.jsx(t.code,{children:`provide/inject`}),`).`]}),`
`,c.jsx(t.h2,{id:`режимы-работы`,children:`Режимы работы`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`executeUse`}),` поддерживает три режима инициализации (enum `,c.jsx(t.code,{children:`ExecuteUseType`}),`), каждый из которых предназначен для своих архитектурных задач:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`global`}),` (`,c.jsx(t.code,{children:`executeUseGlobal`}),`) — единственный экземпляр на всё приложение. Удобно для создания сервисов, которые живут вне конкретного компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`provide`}),` (`,c.jsx(t.code,{children:`executeUseProvide`}),`) — разделение состояния через дерево компонентов (`,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),`). Гарантирует, что дочерние компоненты получат один и тот же экземпляр от ближайшего родителя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`local`}),` (`,c.jsx(t.code,{children:`executeUseLocal`}),`) — единственный экземпляр в замыкании, изолированный внутри собственного `,c.jsx(t.code,{children:`effectScope`}),`.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`различия-между-global-и-local`,children:[`Различия между `,c.jsx(t.code,{children:`global`}),` и `,c.jsx(t.code,{children:`local`})]}),`
`,c.jsxs(t.p,{children:[`Главное архитектурное отличие между режимами `,c.jsx(t.code,{children:`global`}),` и `,c.jsx(t.code,{children:`local`}),` заключается во `,c.jsx(t.strong,{children:`времени инициализации`}),` (когда именно создается экземпляр):`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`global`}),` (Отложенная, но массовая инициализация):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Все коллбеки, обернутые в `,c.jsx(t.code,{children:`global`}),`, складываются в глобальный реестр. Они `,c.jsx(t.strong,{children:`сразу же выполняются все вместе`}),`, когда в точке входа приложения (например, в `,c.jsx(t.code,{children:`main.ts`}),` или при SSR) вызывается функция `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сценарий использования:`}),` Критически важные сервисы (Настройки, Мета-теги, Переводы, Пользовательские сессии), которые должны быть полностью готовы к работе `,c.jsx(t.em,{children:`до`}),` первой отрисовки компонента или должны централизованно пересоздаваться при сбросе приложения.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`local`}),` (Ленивая инициализация):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Экземпляр создается `,c.jsx(t.strong,{children:`только в момент самого первого вызова`}),` этой функции внутри компонента или другого сервиса. При этом, так как инициализация обернута в глобальный `,c.jsx(t.code,{children:`effectScope`}),`, этот синглтон, так же как и глобальный, будет "жить вечно" и не уничтожится при демонтаже компонента, из которого был вызван.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сценарий использования:`}),` Тяжелые или специфические сервисы (например, сложная фильтрация, вебсокет-чат на отдельной странице, аналитика), которые:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Могут вообще не понадобиться во время текущей сессии.`}),`
`,c.jsx(t.li,{children:`Должны инициализироваться ровно тогда, когда пользователь заходит в нужный раздел.`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование-на-примере-глобального-сервиса`,children:`Использование (на примере глобального сервиса)`}),`
`,c.jsx(t.p,{children:`Самый частый сценарий — создание глобального хранилища или сервиса (например, для работы с мета-тегами).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeUseGlobal } from '@dxtmisha/functional'

// 1. Определение синглтона
const item = executeUseGlobal(() => {
  const title = ref('Мой заголовок')
  
  const updateTitle = (newTitle: string) => {
    title.value = newTitle
  }

  return { title, updateTitle }
})

// 2. Экспорт composable-функции (по конвенции Vue)
export const useMeta = () => item()
`})}),`
`,c.jsx(t.p,{children:`Внутри любого компонента Vue:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMeta } from './useMeta'

const { title, updateTitle } = useMeta() // title будет общим для всех вызовов
`})}),`
`,c.jsx(t.h2,{id:`использование-provide--inject`,children:`Использование Provide / Inject`}),`
`,c.jsxs(t.p,{children:[`Если нужно, чтобы состояние жило только в рамках конкретного дерева компонентов (например, форма и её внутренние поля), используется `,c.jsx(t.code,{children:`executeUseProvide`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executeUseProvide } from '@dxtmisha/functional'

const useFormState = executeUseProvide((initialData: any) => {
  // ... логика инициализации реактивного состояния
  return { /* ... */ }
})
`})}),`
`,c.jsxs(t.p,{children:[`При первом вызове `,c.jsx(t.code,{children:`useFormState(data)`}),` в компоненте-родителе состояние проинициализируется и будет передано вниз (через `,c.jsx(t.code,{children:`provide`}),`). Любой дочерний компонент, вызвав `,c.jsx(t.code,{children:`useFormState()`}),`, получит этот же экземпляр через `,c.jsx(t.code,{children:`inject`}),`.`]}),`
`,c.jsx(t.h2,{id:`управление-экземпляром`,children:`Управление экземпляром`}),`
`,c.jsxs(t.p,{children:[`Функции `,c.jsx(t.code,{children:`executeUse`}),` оборачивают результат вашей фабрики и добавляют специальные методы для управления жизненным циклом (зависит от режима).`]}),`
`,c.jsx(t.h3,{id:`метод-init`,children:`Метод init()`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`init()`}),` — это просто заглушка, которая возвращает сам объект. Она нужна исключительно для того, чтобы в коде компонента можно было явно выделить место первоначального вызова.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const service = useMeta()

// Явное определение точки входа
service.init()
`})}),`
`,c.jsx(t.h3,{id:`сброс-и-переинициализация`,children:`Сброс и переинициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const service = useMeta()

// Сброс закешированного экземпляра (доступно для local и global).
// При следующем вызове composable будет создан новый экземпляр.
if (service.destroyExecute) {
  service.destroyExecute()
}
`})}),`
`,c.jsxs(t.p,{children:[`Кроме того, для глобальных синглтонов доступна функция `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),`, которая принудительно переинициализирует все зарегистрированные глобальные `,c.jsx(t.code,{children:`callback`}),` методы (может быть полезно при SSR инициализации или полном сбросе приложения).`]}),`
`,c.jsxs(t.p,{children:[`Если в вашем приложении подключен плагин `,c.jsx(t.code,{children:`dxtFunctionalPlugin`}),`, вызывать `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` вручную при старте приложения `,c.jsx(t.strong,{children:`не нужно`}),` — плагин делает это автоматически под капотом.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};