import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1ChatMessage-DQMJTj75.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`align`,type:`string`,option:[`incoming`,`outgoing`,`center`]},{name:`attachments`,type:`ChatAttachmentItem[]`},{name:`authorBadge`,type:`string`},{name:`authorName`,type:`string`},{name:`avatar`,type:`string | ConstrBind<AvatarProps>`},{name:`avatarAttrs`,type:`ConstrBind<AvatarProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`chatChoicesAttrs`,type:`ConstrBind<ChatChoicesProps>`},{name:`chatQuoteAttrs`,type:`ConstrBind<ChatQuoteProps>`},{name:`choices`,type:`ChatChoicesProps`},{name:`content`,type:`string`},{name:`copyable`,type:`boolean`},{name:`delayHide`,type:`number`},{name:`editable`,type:`boolean`},{name:`feedback`,type:`string`,option:[`like`,`dislike`]},{name:`feedbackable`,type:`boolean`},{name:`grouped`,type:`boolean`},{name:`highlighted`,type:`boolean`},{name:`iconCopied`,type:`IconValue<IconProps>`},{name:`iconCopy`,type:`IconValue<IconProps>`},{name:`iconDislike`,type:`IconValue<IconProps>`},{name:`iconEdit`,type:`IconValue<IconProps>`},{name:`iconLike`,type:`IconValue<IconProps>`},{name:`iconQuote`,type:`IconValue<IconProps>`},{name:`iconRegenerate`,type:`IconValue<IconProps>`},{name:`iconRetry`,type:`IconValue<IconProps>`},{name:`id`,type:`string`},{name:`inputFileItemAttrs`,type:`ConstrBind<InputFileItemProps>`},{name:`isSkeleton`,type:`boolean`},{name:`layout`,type:`string`,option:[`bubbles`,`feed`]},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`quotable`,type:`boolean`},{name:`quotableSelection`,type:`boolean`},{name:`quotes`,type:`ChatQuoteItem[]`},{name:`regeneratable`,type:`boolean`},{name:`retryable`,type:`boolean`},{name:`role`,type:`string`,option:[`user`,`assistant`,`operator`,`system`]},{name:`selected`,type:`boolean`},{name:`status`,type:`string`,option:[`sending`,`sent`,`delivered`,`read`,`thinking`,`streaming`,`error`]},{name:`textChatThinking`,type:`TextValue`},{name:`textCopiedClipboard`,type:`TextValue`},{name:`textCopy`,type:`TextValue`},{name:`textDislike`,type:`TextValue`},{name:`textEdit`,type:`TextValue`},{name:`textError`,type:`TextValue`},{name:`textLike`,type:`TextValue`},{name:`textQuote`,type:`TextValue`},{name:`textRegenerate`,type:`TextValue`},{name:`textReply`,type:`TextValue`},{name:`textRetry`,type:`TextValue`},{name:`time`,type:`string`},{name:`timePlacement`,type:`string`,option:[`meta`,`footer`]},{name:`timeTitle`,type:`string`}],v=[{name:`actions`,description:`Extra custom action buttons appended to the action bar / Дополнительные кнопки действий в панели под сообщением`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`after`,description:`Content rendered after the message bubble (e.g., RAG citations) / Содержимое после пузыря (например, источники)`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`attachments`,description:`Custom attachments rendering slot / Пользовательский слот вложений`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`avatar`,description:`Custom avatar slot / Пользовательский слот аватара`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`before`,description:`Content rendered before the message bubble (e.g., AI reasoning accordion) / Содержимое перед пузырём (например, аккордеон рассуждений ИИ)`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`choices`,description:`Custom choices slot overriding embedded ChatChoices / Пользовательский слот вариантов ответа`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`default`,description:`Primary message body content (e.g., formatted Markdown, code blocks) / Основное содержимое сообщения (Markdown, блоки кода)`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`footer`,description:`Custom footer area / Пользовательская нижняя зона сообщения`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]},{name:`meta`,description:`Custom metadata header slot / Пользовательский слот заголовка метаданных`,properties:[{name:`props`,type:`(ChatMessageSlotData) | undefined`}]}],y=[{name:`attachmentClick`,description:`Emitted when clicking an attachment / Вызывается при клике по вложению`,properties:[{name:`item`,type:`ChatAttachmentItem`},{name:`index`,type:`number`}]},{name:`choiceCancel`,description:`Forwarded when embedded ChatChoices cancels / Пробрасывается при отмене встроенного ChatChoices`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`choiceCustom`,description:`Forwarded when embedded ChatChoices requests a custom answer / Пробрасывается при запросе своего ответа в ChatChoices`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`choiceSelect`,description:`Forwarded when an option in embedded ChatChoices is selected / Пробрасывается при выборе варианта во встроенном ChatChoices`,properties:[{name:`option`,type:`ChatChoiceOption`},{name:`value`,type:`ChatChoicesValue`},{name:`id?`,type:`string | undefined`}]},{name:`choiceSubmit`,description:`Forwarded when embedded ChatChoices submits / Пробрасывается при отправке встроенного ChatChoices`,properties:[{name:`value`,type:`ChatChoicesValue`},{name:`options`,type:`ChatChoiceOption[]`},{name:`id?`,type:`string | undefined`}]},{name:`copy`,description:`Emitted after message text is copied / Вызывается после копирования текста сообщения`,properties:[{name:`value`,type:`string`},{name:`id?`,type:`string | undefined`}]},{name:`edit`,description:`Emitted when clicking edit action / Вызывается при нажатии на редактирование`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`feedback`,description:`Emitted when toggling like/dislike feedback / Вызывается при переключении оценки лайк/дизлайк`,properties:[{name:`value`,type:`ChatMessageFeedback`},{name:`id?`,type:`string | undefined`}]},{name:`quote`,description:`Emitted when user quotes the whole message or a selected excerpt / Вызывается при цитировании всего сообщения или выделенного фрагмента`,properties:[{name:`item`,type:`ChatQuoteItem`}]},{name:`quoteClick`,description:`Emitted when clicking a quoted reference inside the message / Вызывается при клике по цитате внутри сообщения`,properties:[{name:`item`,type:`ChatQuoteItem`}]},{name:`regenerate`,description:`Emitted when clicking regenerate action / Вызывается при нажатии на повторную генерацию`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`retry`,description:`Emitted when clicking retry action / Вызывается при нажатии на повтор отправки`,properties:[{name:`id?`,type:`string | undefined`}]}],b={component:`ChatMessage`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({ChatMessage:()=>O,ChatMessageEventQuote:()=>A,ChatMessageRoles:()=>k,ChatMessageTestStates:()=>j,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{a(),m(),C(),c(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/ChatMessage`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1ChatMessage:g},setup:()=>({args:n}),template:`
      <D1ChatMessage
      v-bind="args"
      :author-name="args.authorName ?? 'Gemini'"
      :author-badge="args.authorBadge ?? 'AI'"
      :content="args.content ?? 'Hello! Your parcel is on the way and arrives tomorrow. Can I help with anything else?'"
      :time="args.time ?? '10:24'"
      copyable
      quotable
      regeneratable
      feedbackable
    />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chatMessage`);await T(r).toBeInTheDocument()}},k={name:`Роли, раскладки и статусы`,render:()=>({components:{D1ChatMessage:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage role="system" content="Today"/>
          <D1ChatMessage
            role="assistant"
            author-name="Gemini"
            author-badge="AI"
            content="Hello! How can I assist you?"
            time="2m ago"
            copyable
            quotable
            regeneratable
            feedbackable
          />
          <D1ChatMessage
            role="user"
            content="Check my last invoice please."
            time="1m ago"
            status="read"
          />
          <D1ChatMessage
            role="operator"
            author-name="Anna"
            author-badge="Operator"
            status="thinking"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatMessage`);await T(r.length).toBe(4),await T(r[0]).toHaveClass(`d1-chatMessage--role--system`),await T(r[2]).toHaveClass(`d1-chatMessage--align--outgoing`),await T(r[3]).toHaveClass(`d1-chatMessage--status--thinking`)}},A={name:`Событие: quote`,render:()=>({components:{D1ChatMessage:g},setup(){let n=e(``);return{quoted:n,onQuote:r=>{n.value=r.text}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage
            id="m-quote"
            author-name="Assistant"
            content="Quote this reply into the composer."
            quotable
            @quote="onQuote"
          />
          <div class="wiki-storybook-card">Quoted: <span data-testid="quoted">{{ quoted }}</span></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[aria-label="Reply"], [data-chat-action="quote"]`);await E.click(r),await T(n.querySelector(`[data-testid="quoted"]`)).toHaveTextContent(`Quote this reply into the composer.`)}},j={name:`Тест: Лента, группировка, подсветка и ошибка`,render:()=>({components:{D1ChatMessage:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage layout="feed" status="streaming" content="Streaming response tokens"/>
          <D1ChatMessage grouped highlighted status="error" content="Failed to send message"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatMessage`);await T(r.length).toBe(2),await T(r[0]).toHaveClass(`d1-chatMessage--layout--feed`),await T(r[0]).toHaveClass(`d1-chatMessage--status--streaming`),await T(r[1]).toHaveClass(`d1-chatMessage--grouped`),await T(r[1]).toHaveClass(`d1-chatMessage--highlighted`),await T(r[1]).toHaveClass(`d1-chatMessage--status--error`)}},M=[`ChatMessage`,`ChatMessageRoles`,`ChatMessageEventQuote`,`ChatMessageTestStates`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatMessage },
    setup: () => ({ args }),
    template: \`
      <D1ChatMessage
      v-bind="args"
      :author-name="args.authorName ?? 'Gemini'"
      :author-badge="args.authorBadge ?? 'AI'"
      :content="args.content ?? 'Hello! Your parcel is on the way and arrives tomorrow. Can I help with anything else?'"
      :time="args.time ?? '10:24'"
      copyable
      quotable
      regeneratable
      feedbackable
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatMessage')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Роли, раскладки и статусы',
  render: () => ({
    components: { D1ChatMessage },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage role="system" content="Today"/>
          <D1ChatMessage
            role="assistant"
            author-name="Gemini"
            author-badge="AI"
            content="Hello! How can I assist you?"
            time="2m ago"
            copyable
            quotable
            regeneratable
            feedbackable
          />
          <D1ChatMessage
            role="user"
            content="Check my last invoice please."
            time="1m ago"
            status="read"
          />
          <D1ChatMessage
            role="operator"
            author-name="Anna"
            author-badge="Operator"
            status="thinking"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatMessage')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveClass('d1-chatMessage--role--system')
    await expect(items[2]).toHaveClass('d1-chatMessage--align--outgoing')
    await expect(items[3]).toHaveClass('d1-chatMessage--status--thinking')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Событие: quote',
  render: () => ({
    components: { D1ChatMessage },
    setup() {
      const quoted = ref('')
      const onQuote = (item: ChatQuoteItem) => {
        quoted.value = item.text
      }

      return { quoted, onQuote }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage
            id="m-quote"
            author-name="Assistant"
            content="Quote this reply into the composer."
            quotable
            @quote="onQuote"
          />
          <div class="wiki-storybook-card">Quoted: <span data-testid="quoted">{{ quoted }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const quoteButton = canvasElement.querySelector('[aria-label="Reply"], [data-chat-action="quote"]') as HTMLElement
    await userEvent.click(quoteButton)
    await expect(canvasElement.querySelector('[data-testid="quoted"]')).toHaveTextContent('Quote this reply into the composer.')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Лента, группировка, подсветка и ошибка',
  render: () => ({
    components: { D1ChatMessage },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage layout="feed" status="streaming" content="Streaming response tokens"/>
          <D1ChatMessage grouped highlighted status="error" content="Failed to send message"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatMessage')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatMessage--layout--feed')
    await expect(items[0]).toHaveClass('d1-chatMessage--status--streaming')
    await expect(items[1]).toHaveClass('d1-chatMessage--grouped')
    await expect(items[1]).toHaveClass('d1-chatMessage--highlighted')
    await expect(items[1]).toHaveClass('d1-chatMessage--status--error')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as a,w as i,A as n,S as o,k as r,C as s,O as t};