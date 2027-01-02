import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,Vn as i,Yn as a,b,bi as s,dr as ee,fr as c,i as te,or as m,rr as ne,yi as re}from"./iframe-DcaNqZNv.js";import{n as ie}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n,t as ae}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as p,t as f}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{d,f as oe,l,n as h,o,t as _}from"./wiki-_4Is9OVk.js";import{n as v,t as se}from"./ListFocusInclude-CWfAt4Xa-CKY6oZV7.js";import{a as ce,n as y,o as g,t as le}from"./D1Comment--PCbxeDc.js";var x,S,C;function w(){return(w=B((()=>{i(),b(),se(),f(),g(),ae(),x=class extends te{constructorItems={list:{item:ce,parameters:()=>[this.props,this.naming,this.components]},text:p.getConstrItem(this.props)};focus=new v(this.element,()=>this.naming.getSubClass(`item`),()=>[this.naming.getSubClass(`empty`),this.naming.getSubClass(`list`)]);tree=a(()=>this.toNodes(this.props.list??[],0));getEmptyText(){return this.i(`text`).commentEmpty}getItemBinds(e){let{replies:t,...O}=e;return{...O,onLike:t=>this.emits?.(`like`,t,e.id,e),onReply:()=>this.emits?.(`reply`,e.id,e),onEdit:()=>this.emits?.(`edit`,e.id,e),onRemove:()=>this.onRemove(e)}}onRemove=e=>{let t=this.focus.capture();this.emits?.(`remove`,e.id,e),t()};toNodes(e,t){let O=[],r=t>=(this.props.maxDepth??1/0);for(let i of e){let e=i.replies??[];O.push({item:i,replies:r?[]:this.toNodes(e,t+1)}),r&&O.push(...this.toNodes(e,t))}return O}},S=class extends O{item;constructor(e,t,O,r=x){super(e,t,O),this.item=this.createLogic(r)}getItemSlots(e){let t={};return this.slots?.avatar&&(t.avatar=this.slots.avatar),this.slots?.content&&(t.default=this.slots.content),this.slots?.actions&&(t.actions=this.slots.actions),(this.slots?.reply||e.replies.length>0)&&(t.replies=t=>[this.slots?.reply?.(t),...this.renderReplies(e)]),t}renderItem=e=>m(`li`,{key:e.item.id,class:this.classes?.value.item},this.item.i(`list`).render(this.getItemSlots(e),this.item.getItemBinds(e.item),()=>!0,`comment-${e.item.id}`));renderReplies=e=>e.replies.length===0?[]:[m(`ul`,{key:`replies`,class:this.classes?.value.replies},e.replies.map(this.renderItem))];renderList=()=>{let e=this.item.tree.value;return e.length===0?[m(`div`,{key:`empty`,class:this.classes?.value.empty,tabindex:`-1`},this.slots?.empty?[this.slots.empty()]:this.item.getEmptyText())]:[m(`ul`,c(n.label(this.props.ariaLabel),{key:`list`,class:this.classes?.value.list,tabindex:`-1`}),e.map(this.renderItem))]};initClasses(){return{main:{},list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),replies:this.naming.getSubClass(`replies`),empty:this.naming.getSubClass(`empty`)}}initRender(){let e=this.renderList();return this.initSlot(`default`,e),m(`div`,c(this.getAttrs(),this.getRootBindings()),e)}},C={maxDepth:2}})))()}var T;function E(){return(E=B((()=>{y(),T=le})))()}var D;function u(){return(u=B((()=>{w(),D={...C}})))()}var k;function A(){return(A=B((()=>{i(),w(),E(),u(),k=ne({name:`D1CommentList`,inheritAttrs:!1,__name:`D1CommentList`,props:ee({ariaLabel:{},itemAttrs:{},textCommentEmpty:{type:[String,Function]},list:{},maxDepth:{}},D),emits:[`like`,`reply`,`edit`,`remove`],setup(e,{expose:t,emit:O}){let r=a(()=>({main:{"d1-commentList":!0}})),i=a(()=>({})),b=new S(`d1.commentList`,e,{emits:O,classes:r,styles:i,components:{comment:T}}),s=b.render();return t(b.expose()),s}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{_(),u(),N=[{name:`ariaLabel`,type:`string`},{name:`itemAttrs`,type:`ConstrBind<CommentProps>`},{name:`list`,type:`readonly CommentListData[]`},{name:`maxDepth`,type:`number`},{name:`textCommentEmpty`,type:`TextValue`}],P=[{name:`actions`,description:`Extra buttons of a comment / Дополнительные кнопки комментария`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]},{name:`avatar`,description:`Custom avatar of a comment / Пользовательский аватар комментария`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]},{name:`content`,description:`Replaces the text of a comment / Заменяет текст комментария`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]},{name:`default`,description:`Content after the list, for example a comment form / Содержимое после списка, например форма комментария`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`empty`,description:`Empty state content / Содержимое пустого состояния`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`reply`,description:`Content under a comment before its replies, for example a reply form / Содержимое под комментарием перед ответами, например форма ответа`,properties:[{name:`props`,type:`(CommentSlotData) | undefined`}]}],F=[{name:`edit`,description:`The edit button was pressed / Нажата кнопка редактирования`,properties:[{name:`id`,type:`CommentId`},{name:`item`,type:`CommentListData`}]},{name:`like`,description:`The like button was pressed; 'liked' is the requested new state / Нажата «нравится»; 'liked' — запрошенное новое состояние`,properties:[{name:`liked`,type:`boolean`},{name:`id`,type:`CommentId`},{name:`item`,type:`CommentListData`}]},{name:`remove`,description:`The delete button was pressed / Нажата кнопка удаления`,properties:[{name:`id`,type:`CommentId`},{name:`item`,type:`CommentListData`}]},{name:`reply`,description:`The reply button was pressed / Нажата кнопка ответа`,properties:[{name:`id`,type:`CommentId`},{name:`item`,type:`CommentListData`}]}],I={component:`CommentList`,props:N,slots:P,events:F,defaults:D,wikiDesign:h}})))()}var R;function z(){return(z=B((()=>{oe(),o(),L(),R=new d(I.component,I.props,I.defaults,I.wikiDesign,l,ie)})))()}var t=e({CommentList:()=>W,CommentListEventEdit:()=>J,CommentListEventLike:()=>K,CommentListEventRemove:()=>Y,CommentListEventReply:()=>q,CommentListMaxDepth:()=>G,CommentListSlots:()=>X,CommentListTestEmpty:()=>Z,__namedExportsOrder:()=>Q,default:()=>U}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=B((()=>{re(),M(),z(),i(),s(),{expect:V,userEvent:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/CommentList`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},W={render:e=>({components:{D1CommentList:j},setup:()=>({args:e}),template:`
      <D1CommentList v-bind="args" :list="[{ id: 1, authorName: 'Anna', content: 'Great product.', replies: [{ id: 2, authorName: 'Support', content: 'Thank you!' }] }]"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-commentList`);await V(t).toHaveTextContent(`Great product.`),await V(t).toHaveTextContent(`Thank you!`)}},G={name:`Глубина вложенности`,render:()=>({components:{D1CommentList:j},setup(){return{list:[{id:1,authorName:`Anna`,content:`Great product.`,likeable:!0,replyable:!0,editable:!0,removable:!0,replies:[{id:2,authorName:`Support`,content:`Thank you!`,replies:[{id:3,authorName:`Boris`,content:`Agree.`}]}]}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" :max-depth="1"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await V(e.querySelectorAll(`.d1-commentList__replies`).length).toBe(1),await V(e.querySelector(`.d1-commentList__replies`)).toHaveTextContent(`Agree.`)}},K={name:`Событие: like`,render:()=>({components:{D1CommentList:j},setup(){let e=[{id:1,authorName:`Anna`,content:`Great product.`,likeable:!0,replyable:!0,editable:!0,removable:!0,replies:[{id:2,authorName:`Support`,content:`Thank you!`,replies:[{id:3,authorName:`Boris`,content:`Agree.`}]}]}],t=r(``);return{list:e,result:t,onLike:(e,O)=>{t.value=`${e} ${O}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelectorAll(`li button`)[0]),await V(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`true 1`)}},q={name:`Событие: reply`,render:()=>({components:{D1CommentList:j},setup(){let e=[{id:1,authorName:`Anna`,content:`Great product.`,likeable:!0,replyable:!0,editable:!0,removable:!0,replies:[{id:2,authorName:`Support`,content:`Thank you!`,replies:[{id:3,authorName:`Boris`,content:`Agree.`}]}]}],t=r(``);return{list:e,result:t,onReply:e=>{t.value=`${e}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelectorAll(`li button`)[1]),await V(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},J={name:`Событие: edit`,render:()=>({components:{D1CommentList:j},setup(){let e=[{id:1,authorName:`Anna`,content:`Great product.`,likeable:!0,replyable:!0,editable:!0,removable:!0,replies:[{id:2,authorName:`Support`,content:`Thank you!`,replies:[{id:3,authorName:`Boris`,content:`Agree.`}]}]}],t=r(``);return{list:e,result:t,onEdit:e=>{t.value=`${e}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelectorAll(`li button`)[2]),await V(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},Y={name:`Событие: remove`,render:()=>({components:{D1CommentList:j},setup(){let e=[{id:1,authorName:`Anna`,content:`Great product.`,likeable:!0,replyable:!0,editable:!0,removable:!0,replies:[{id:2,authorName:`Support`,content:`Thank you!`,replies:[{id:3,authorName:`Boris`,content:`Agree.`}]}]}],t=r(``);return{list:e,result:t,onRemove:e=>{t.value=`${e}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelectorAll(`li button`)[3]),await V(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},X={name:`Слоты`,render:()=>({components:{D1CommentList:j},setup(){return{list:[{id:1,authorName:`Anna`,content:`Great product.`,likeable:!0,replyable:!0,editable:!0,removable:!0,replies:[{id:2,authorName:`Support`,content:`Thank you!`,replies:[{id:3,authorName:`Boris`,content:`Agree.`}]}]}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list">
            <template #reply="{ id }">
              <span data-testid="reply">Form {{ id }}</span>
            </template>
            <span data-testid="after">Show more</span>
          </D1CommentList>
        </div>
      
    `}),play:async({canvasElement:e})=>{await V(e.querySelectorAll(`[data-testid="reply"]`).length).toBe(3),await V(e.querySelector(`[data-testid="after"]`)).toBeInTheDocument()}},Z={name:`Тест: Пустой список`,render:()=>({components:{D1CommentList:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="[]"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-commentList`);await V(t).toHaveTextContent(`No comments yet`)}},Q=[`CommentList`,`CommentListMaxDepth`,`CommentListEventLike`,`CommentListEventReply`,`CommentListEventEdit`,`CommentListEventRemove`,`CommentListSlots`,`CommentListTestEmpty`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CommentList },
    setup: () => ({ args }),
    template: \`
      <D1CommentList v-bind="args" :list="[{ id: 1, authorName: 'Anna', content: 'Great product.', replies: [{ id: 2, authorName: 'Support', content: 'Thank you!' }] }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-commentList')
    await expect(component).toHaveTextContent('Great product.')
    await expect(component).toHaveTextContent('Thank you!')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Глубина вложенности',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" :max-depth="1"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-commentList__replies').length).toBe(1)
    await expect(canvasElement.querySelector('.d1-commentList__replies')).toHaveTextContent('Agree.')
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Событие: like',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onLike = (liked: boolean, id: string | number) => {
        result.value = \`\${liked} \${id}\`
      }

      return { list, result, onLike }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('true 1')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Событие: reply',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onReply = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { list, result, onReply }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[1] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Событие: edit',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onEdit = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { list, result, onEdit }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[2] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие: remove',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { list, result, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[3] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list">
            <template #reply="{ id }">
              <span data-testid="reply">Form {{ id }}</span>
            </template>
            <span data-testid="after">Show more</span>
          </D1CommentList>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="reply"]').length).toBe(3)
    await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустой список',
  render: () => ({
    components: { D1CommentList },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="[]"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-commentList')
    await expect(component).toHaveTextContent('No comments yet')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,t as c,z as d,Y as i,$ as l,J as n,G as o,K as r,X as s,W as t,R as u};