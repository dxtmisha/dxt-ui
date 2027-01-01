import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma/Classes/FigmaPostAbstract - Базовый класс сообщений`}),`
`,c.jsx(t.h1,{id:`класс-figmapostabstract`,children:`Класс FigmaPostAbstract`}),`
`,c.jsx(t.p,{children:`Базовый абстрактный класс для управления обменом сообщениями между плагином Figma (backend) и UI (frontend). Обеспечивает структурированную основу для двусторонней связи со встроенной проверкой и управлением несколькими слушателями.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Двусторонняя поддержка`}),` — База как для `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),`, так и для `,c.jsx(t.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка сообщений`}),` — Использует `,c.jsx(t.code,{children:`FigmaPostCode`}),`, чтобы гарантировать, что сообщения исходят из того же экземпляра плагина.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Множественные слушатели`}),` — Поддерживает несколько колбэков для одного типа сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочка вызовов`}),` — Методы, такие как `,c.jsx(t.code,{children:`make`}),` и `,c.jsx(t.code,{children:`add`}),`, возвращают `,c.jsx(t.code,{children:`this`}),`, что позволяет писать более лаконичный код.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует слушатель сообщений. Этот метод гарантирует, что специфичная для среды настройка (`,c.jsx(t.code,{children:`prepare`}),`) будет выполнена ровно один раз, независимо от того, сколько раз вызывается `,c.jsx(t.code,{children:`make`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const messenger = new FigmaPluginMessenger().make()
`})}),`
`,c.jsx(t.h3,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Регистрирует функцию обратного вызова (колбэк), которая будет выполнена при получении сообщения определенного типа.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Уникальный идентификатор типа сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — Функция, вызываемая при получении сообщения. Получает данные сообщения в качестве первого аргумента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`once: boolean = false`}),` — Если установлено значение `,c.jsx(t.code,{children:`true`}),`, колбэк будет автоматически удален после одного вызова.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger
  .add('update-selection', (data) => console.log('Выбор:', data.count))
  .add('init', (data) => console.log('Init:', data), true)
  .add('close', () => figma.closePlugin())
`})}),`
`,c.jsx(t.h3,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Удаляет ранее зарегистрированную функцию обратного вызова для определенного типа сообщения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Уникальный идентификатор типа сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — Функция, которая будет удалена из слушателей.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const onUpdate = (data) => console.log('Выбор:', data.count)

messenger
  .add('update-selection', onUpdate)
  .remove('update-selection', onUpdate)
`})}),`
`,c.jsx(t.h2,{id:`расширение-класса`,children:`Расширение класса`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FigmaPostAbstract`}),` является абстрактным классом и служит основой для создания собственных мессенджеров. Для его использования необходимо создать производный класс и реализовать два обязательных метода:`]}),`
`,c.jsx(t.h3,{id:`post`,children:c.jsx(t.code,{children:`post`})}),`
`,c.jsxs(t.p,{children:[`Абстрактный метод для реализации логики отправки сообщений на другую сторону. В производном классе этот метод должен инкапсулировать системный вызов отправки (например, `,c.jsx(t.code,{children:`postMessage`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Уникальный идентификатор типа сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: Message`}),` — Данные сообщения для отправки.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`post<Message>(type: string, message?: Message): void {
  // Реализация системной отправки
}
`})}),`
`,c.jsx(t.h3,{id:`prepare`,children:c.jsx(t.code,{children:`prepare`})}),`
`,c.jsxs(t.p,{children:[`Абстрактный защищенный метод для настройки системного слушателя входящих событий. Метод вызывается автоматически один раз при вызове `,c.jsx(t.code,{children:`make()`}),`. Внутри реализации при получении данных необходимо вызвать `,c.jsx(t.code,{children:`this.onMessage(data)`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected prepare(): void {
  // Настройка подписки на системные события
}
`})}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.p,{children:`После реализации собственного класса, работа с ним строится следующим образом:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание экземпляра и инициализация`}),`: Вызовите метод `,c.jsx(t.code,{children:`make()`}),` для запуска слушателя (вызывает ваш `,c.jsx(t.code,{children:`prepare`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Подписка на сообщения`}),`: Используйте метод `,c.jsx(t.code,{children:`add(type, callback)`}),` для обработки входящих данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отправка сообщений`}),`: Используйте метод `,c.jsx(t.code,{children:`post(type, data)`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = new MyMessenger().make();

messenger.add('my-event', (data) => {
  console.log('Получено сообщение:', data);
});

messenger.post('my-event', { hello: 'world' });
`})}),`
`,c.jsx(t.h2,{id:`структуры-данных`,children:`Структуры данных`}),`
`,c.jsx(t.h3,{id:`uifigmamessengerdata`,children:c.jsx(t.code,{children:`UiFigmaMessengerData`})}),`
`,c.jsx(t.p,{children:`Структура объекта данных, передаваемого через систему сообщений:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Код проверки из `,c.jsx(t.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Идентификатор сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: Message`}),` — Сами полезные данные сообщения.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};