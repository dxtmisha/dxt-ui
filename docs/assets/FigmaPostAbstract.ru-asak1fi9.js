import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma/Classes/FigmaPostAbstract - Базовый класс сообщений`}),`
`,c.jsx(n.h1,{id:`класс-figmapostabstract`,children:`Класс FigmaPostAbstract`}),`
`,c.jsx(n.p,{children:`Базовый абстрактный класс для управления обменом сообщениями между плагином Figma (backend) и UI (frontend). Обеспечивает структурированную основу для двусторонней связи со встроенной проверкой и управлением несколькими слушателями.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Двусторонняя поддержка`}),` — База как для `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),`, так и для `,c.jsx(n.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка сообщений`}),` — Использует `,c.jsx(n.code,{children:`FigmaPostCode`}),`, чтобы гарантировать, что сообщения исходят из того же экземпляра плагина.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Множественные слушатели`}),` — Поддерживает несколько колбэков для одного типа сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочка вызовов`}),` — Методы, такие как `,c.jsx(n.code,{children:`make`}),` и `,c.jsx(n.code,{children:`add`}),`, возвращают `,c.jsx(n.code,{children:`this`}),`, что позволяет писать более лаконичный код.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует слушатель сообщений. Этот метод гарантирует, что специфичная для среды настройка (`,c.jsx(n.code,{children:`prepare`}),`) будет выполнена ровно один раз, независимо от того, сколько раз вызывается `,c.jsx(n.code,{children:`make`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const messenger = new FigmaPluginMessenger().make()
`})}),`
`,c.jsx(n.h3,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:`Регистрирует функцию обратного вызова (колбэк), которая будет выполнена при получении сообщения определенного типа.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Уникальный идентификатор типа сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — Функция, вызываемая при получении сообщения. Получает данные сообщения в качестве первого аргумента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`once: boolean = false`}),` — Если установлено значение `,c.jsx(n.code,{children:`true`}),`, колбэк будет автоматически удален после одного вызова.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger
  .add('update-selection', (data) => console.log('Выбор:', data.count))
  .add('init', (data) => console.log('Init:', data), true)
  .add('close', () => figma.closePlugin())
`})}),`
`,c.jsx(n.h3,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Удаляет ранее зарегистрированную функцию обратного вызова для определенного типа сообщения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Уникальный идентификатор типа сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — Функция, которая будет удалена из слушателей.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const onUpdate = (data) => console.log('Выбор:', data.count)

messenger
  .add('update-selection', onUpdate)
  .remove('update-selection', onUpdate)
`})}),`
`,c.jsx(n.h2,{id:`расширение-класса`,children:`Расширение класса`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FigmaPostAbstract`}),` является абстрактным классом и служит основой для создания собственных мессенджеров. Для его использования необходимо создать производный класс и реализовать два обязательных метода:`]}),`
`,c.jsx(n.h3,{id:`post`,children:c.jsx(n.code,{children:`post`})}),`
`,c.jsxs(n.p,{children:[`Абстрактный метод для реализации логики отправки сообщений на другую сторону. В производном классе этот метод должен инкапсулировать системный вызов отправки (например, `,c.jsx(n.code,{children:`postMessage`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Уникальный идентификатор типа сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: Message`}),` — Данные сообщения для отправки.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`post<Message>(type: string, message?: Message): void {
  // Реализация системной отправки
}
`})}),`
`,c.jsx(n.h3,{id:`prepare`,children:c.jsx(n.code,{children:`prepare`})}),`
`,c.jsxs(n.p,{children:[`Абстрактный защищенный метод для настройки системного слушателя входящих событий. Метод вызывается автоматически один раз при вызове `,c.jsx(n.code,{children:`make()`}),`. Внутри реализации при получении данных необходимо вызвать `,c.jsx(n.code,{children:`this.onMessage(data)`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected prepare(): void {
  // Настройка подписки на системные события
}
`})}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.p,{children:`После реализации собственного класса, работа с ним строится следующим образом:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создание экземпляра и инициализация`}),`: Вызовите метод `,c.jsx(n.code,{children:`make()`}),` для запуска слушателя (вызывает ваш `,c.jsx(n.code,{children:`prepare`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Подписка на сообщения`}),`: Используйте метод `,c.jsx(n.code,{children:`add(type, callback)`}),` для обработки входящих данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отправка сообщений`}),`: Используйте метод `,c.jsx(n.code,{children:`post(type, data)`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const messenger = new MyMessenger().make();

messenger.add('my-event', (data) => {
  console.log('Получено сообщение:', data);
});

messenger.post('my-event', { hello: 'world' });
`})}),`
`,c.jsx(n.h2,{id:`структуры-данных`,children:`Структуры данных`}),`
`,c.jsx(n.h3,{id:`uifigmamessengerdata`,children:c.jsx(n.code,{children:`UiFigmaMessengerData`})}),`
`,c.jsx(n.p,{children:`Структура объекта данных, передаваемого через систему сообщений:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Код проверки из `,c.jsx(n.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Идентификатор сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: Message`}),` — Сами полезные данные сообщения.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};