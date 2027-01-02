import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as s,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1Comment--PCbxeDc.js";var _,v,y,b;function x(){return(x=e((()=>{t(),i(),_=[{name:`authorName`,type:`string`},{name:`avatar`,type:`string | ConstrBind<AvatarProps>`},{name:`avatarAttrs`,type:`ConstrBind<AvatarProps>`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`content`,type:`string`},{name:`disabled`,type:`boolean`},{name:`editable`,type:`boolean`},{name:`iconEdit`,type:`IconValue<IconProps>`},{name:`iconLike`,type:`IconValue<IconProps>`},{name:`iconRemove`,type:`IconValue<IconProps>`},{name:`iconReply`,type:`IconValue<IconProps>`},{name:`id`,type:`CommentId`},{name:`likeable`,type:`boolean`},{name:`liked`,type:`boolean`},{name:`likes`,type:`NumberOrString`},{name:`rating`,type:`NumberOrString`},{name:`ratingAttrs`,type:`ConstrBind<RatingProps>`},{name:`ratingCount`,type:`NumberOrString`},{name:`removable`,type:`boolean`},{name:`replyable`,type:`boolean`},{name:`textDelete`,type:`TextValue`},{name:`textEdit`,type:`TextValue`},{name:`textLike`,type:`TextValue`},{name:`textReply`,type:`TextValue`},{name:`time`,type:`string`},{name:`timeTitle`,type:`string`}],v=[{name:`actions`,description:`Extra buttons after the standard ones / Дополнительные кнопки после стандартных`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]},{name:`avatar`,description:`Custom avatar / Пользовательский аватар`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]},{name:`default`,description:`Replaces the comment text / Заменяет текст комментария`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]},{name:`replies`,description:`Replies and the reply form / Ответы и форма ответа`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]}],y=[{name:`edit`,description:`The edit button was pressed / Нажата кнопка редактирования`,properties:[{name:`id?`,type:`CommentId | undefined`}]},{name:`like`,description:`The like button was pressed; 'liked' is the requested new state / Нажата «нравится»; 'liked' — запрошенное новое состояние`,properties:[{name:`liked`,type:`boolean`},{name:`id?`,type:`CommentId | undefined`}]},{name:`remove`,description:`The delete button was pressed / Нажата кнопка удаления`,properties:[{name:`id?`,type:`CommentId | undefined`}]},{name:`reply`,description:`The reply button was pressed / Нажата кнопка ответа`,properties:[{name:`id?`,type:`CommentId | undefined`}]}],b={component:`Comment`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,n)})))()}var w=r({Comment:()=>O,CommentActions:()=>A,CommentEventEdit:()=>N,CommentEventLike:()=>j,CommentEventRemove:()=>P,CommentEventReply:()=>M,CommentRating:()=>k,CommentSlots:()=>F,CommentTestDisabled:()=>I,__namedExportsOrder:()=>L,default:()=>D}),T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{a(),m(),C(),c(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/Comment`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1Comment:g},setup:()=>({args:e}),template:`
      <D1Comment v-bind="args" author-name="Anna" time="2 hours ago" content="Fast delivery, thank you!"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-comment`);await T(r).toHaveTextContent(`Anna`),await T(r).toHaveTextContent(`Fast delivery, thank you!`)}},k={name:`Отзыв с оценкой`,render:()=>({components:{D1Comment:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Boris" content="Good quality." :rating="4"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`.d1-comment__rating`)).toBeInTheDocument()}},A={name:`Действия`,render:()=>({components:{D1Comment:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna" content="All actions." likeable replyable editable removable liked :likes="15"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelectorAll(`.d1-comment__action`).length).toBe(4),await T(e.querySelector(`.d1-comment__actions`)).toHaveTextContent(`15`)}},j={name:`Событие: like`,render:()=>({components:{D1Comment:g},setup(){let e=s(``);return{result:e,onLike:(r,s)=>{e.value=`${r} ${s}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Like me." likeable @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await E.click(e.querySelectorAll(`.d1-comment__action`)[0]),await T(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`true 1`)}},M={name:`Событие: reply`,render:()=>({components:{D1Comment:g},setup(){let e=s(``);return{result:e,onReply:r=>{e.value=`${r}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Reply to me." replyable @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await E.click(e.querySelectorAll(`.d1-comment__action`)[0]),await T(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},N={name:`Событие: edit`,render:()=>({components:{D1Comment:g},setup(){let e=s(``);return{result:e,onEdit:r=>{e.value=`${r}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Edit me." editable @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await E.click(e.querySelectorAll(`.d1-comment__action`)[0]),await T(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},P={name:`Событие: remove`,render:()=>({components:{D1Comment:g},setup(){let e=s(``);return{result:e,onRemove:r=>{e.value=`${r}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Delete me." removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await E.click(e.querySelectorAll(`.d1-comment__action`)[0]),await T(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},F={name:`Слоты`,render:()=>({components:{D1Comment:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna">
            <template #actions>
              <span data-testid="actions">Share</span>
            </template>
            <template #replies>
              <D1Comment author-name="Support" content="Thank you!"/>
            </template>
          </D1Comment>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`[data-testid="actions"]`)).toBeInTheDocument(),await T(e.querySelector(`.d1-comment__replies .d1-comment`)).toHaveTextContent(`Support`)}},I={name:`Тест: Отключённые действия и отсутствие действий`,render:()=>({components:{D1Comment:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna" content="Disabled." likeable replyable disabled/>
          <D1Comment author-name="Boris" content="No actions."/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-comment`);await T(r[0]?.querySelector(`.d1-comment__action`)).toBeDisabled(),await T(r[1]?.querySelector(`.d1-comment__actions`)).not.toBeInTheDocument()}},L=[`Comment`,`CommentRating`,`CommentActions`,`CommentEventLike`,`CommentEventReply`,`CommentEventEdit`,`CommentEventRemove`,`CommentSlots`,`CommentTestDisabled`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Comment },
    setup: () => ({ args }),
    template: \`
      <D1Comment v-bind="args" author-name="Anna" time="2 hours ago" content="Fast delivery, thank you!"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-comment')
    await expect(component).toHaveTextContent('Anna')
    await expect(component).toHaveTextContent('Fast delivery, thank you!')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Отзыв с оценкой',
  render: () => ({
    components: { D1Comment },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Boris" content="Good quality." :rating="4"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-comment__rating')).toBeInTheDocument()
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Действия',
  render: () => ({
    components: { D1Comment },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna" content="All actions." likeable replyable editable removable liked :likes="15"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-comment__action').length).toBe(4)
    await expect(canvasElement.querySelector('.d1-comment__actions')).toHaveTextContent('15')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Событие: like',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onLike = (liked: boolean, id: string | number) => {
        result.value = \`\${liked} \${id}\`
      }

      return { result, onLike }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Like me." likeable @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('true 1')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Событие: reply',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onReply = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { result, onReply }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Reply to me." replyable @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Событие: edit',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onEdit = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { result, onEdit }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Edit me." editable @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Событие: remove',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { result, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Delete me." removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Comment },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna">
            <template #actions>
              <span data-testid="actions">Share</span>
            </template>
            <template #replies>
              <D1Comment author-name="Support" content="Thank you!"/>
            </template>
          </D1Comment>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="actions"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.d1-comment__replies .d1-comment')).toHaveTextContent('Support')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённые действия и отсутствие действий',
  render: () => ({
    components: { D1Comment },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna" content="Disabled." likeable replyable disabled/>
          <D1Comment author-name="Boris" content="No actions."/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-comment')
    await expect(items[0]?.querySelector('.d1-comment__action')).toBeDisabled()
    await expect(items[1]?.querySelector('.d1-comment__actions')).not.toBeInTheDocument()
  }
}`,...I.parameters?.docs?.source}}}})))()}export{P as a,F as c,S as d,C as f,j as i,w as l,A as n,M as o,N as r,k as s,O as t,R as u};