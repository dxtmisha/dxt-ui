import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as p,O,Pr as _,Vn as a,Yn as c,at as s,b,bi as v,dr as u,fr as d,i,or as ee,rr as te,yi as ne}from"./iframe-DcaNqZNv.js";import{n as re}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n,t}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as h,t as g}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{d as ie,f,l,n as y,o,t as x}from"./wiki-_4Is9OVk.js";import{n as S,t as C}from"./Button-vVoLmbHD.js";import{n as w,t as ae}from"./Chip-CVbgxq0E.js";var T,E,D;function r(){return(r=H((()=>{b(),t(),g(),a(),T=class extends i{constructorItems={text:h.getConstrItem(this.props)};get binds(){return{...n.role(`group`),...n.label(this.props.ariaLabel)}}getList(){return(this.props.list??[]).filter(e=>p(e.value)&&e.count!==0)}getItemBinds(e){let m=!!e.selected;return{label:e.count===void 0?e.value:`${e.value} ${e.count}`,selected:m,disabled:this.props.disabled,title:e.title,onClick:()=>this.onSelect(e),...n.pressed(m)}}getAddBinds(){return{type:`button`,icon:this.props.iconAdd,disabled:this.props.disabled,onClick:this.onAdd,...n.label(this.i(`text`).addReaction)}}onAdd=e=>{this.props.disabled||this.emits?.(`add`,e)};onSelect=e=>{this.props.disabled||this.emits?.(`select`,e.value,!e.selected)}},E=class extends O{item;constructor(e,m,p,O=T){super(e,m,p),this.item=this.createLogic(O)}renderList=()=>{let e=[];for(let m of this.item.getList())this.components?.renderAdd(e,`chip`,d(s(this.item.getItemBinds(m)),s(this.props.chipAttrs??{}),{class:this.classes?.value.item}),void 0,`chatReaction-${m.value}`);return e};renderAdd=()=>this.props.addable?this.components?.render(`button`,d(s(this.item.getAddBinds()),s(this.props.buttonAttrs??{}),{class:this.classes?.value.add}))??[]:[];initClasses(){return{main:{},item:this.naming.getSubClass(`item`),add:this.naming.getSubClass(`add`)}}initRender(){let e=[...this.renderList(),...this.renderAdd()];return this.initSlot(`default`,e),ee(`div`,d(this.item.binds,this.getAttrs(),this.getRootBindings()),e)}},D={iconAdd:`add_reaction`}})))()}var k;function A(){return(A=H((()=>{r(),k={...D,chipAttrs:{size:`sm`,roundedFull:!0}}})))()}var j;function M(){return(M=H((()=>{a(),r(),S(),w(),A(),j=te({name:`D1ChatReactions`,inheritAttrs:!1,__name:`D1ChatReactions`,props:u({ariaLabel:{},buttonAttrs:{},textAddReaction:{type:[String,Function]},list:{},addable:{type:Boolean},iconAdd:{},chipAttrs:{},disabled:{type:Boolean}},k),emits:[`select`,`add`],setup(e,{expose:m,emit:p}){let O=e,_=c(()=>({main:{"d1-chatReactions":!0,"d1-chatReactions--disabled":O.disabled}})),a=c(()=>({})),s=new E(`d1.chatReactions`,O,{emits:p,classes:_,styles:a,components:{button:C,chip:ae},compMod:{button:{text:!0,roundedFull:!0,size:`sm`,palette:`neutral`}}}),b=s.render();return m(s.expose()),b}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{x(),A(),F=[{name:`addable`,type:`boolean`},{name:`ariaLabel`,type:`string`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`disabled`,type:`boolean`},{name:`iconAdd`,type:`IconValue<IconProps>`},{name:`list`,type:`readonly ChatReactionItem[]`},{name:`textAddReaction`,type:`TextValue`}],I=[{name:`default`,description:`Content after the reactions, for example an emoji picker trigger / Содержимое после реакций, например кнопка выбора эмодзи`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],L=[{name:`add`,description:`The add button was pressed / Нажата кнопка добавления`,properties:[{name:`event`,type:`MouseEvent`}]},{name:`select`,description:`A reaction was toggled; 'selected' is the requested new state / Реакция переключена; 'selected' — запрошенное новое состояние`,properties:[{name:`value`,type:`string`},{name:`selected`,type:`boolean`}]}],R={component:`ChatReactions`,props:F,slots:I,events:L,defaults:k,wikiDesign:y}})))()}var B;function V(){return(V=H((()=>{f(),o(),z(),B=new ie(R.component,R.props,R.defaults,R.wikiDesign,l,re)})))()}var m=e({ChatReactions:()=>K,ChatReactionsAddable:()=>q,ChatReactionsEventAdd:()=>Y,ChatReactionsEventSelect:()=>J,ChatReactionsSlots:()=>X,ChatReactionsTestStates:()=>Z,__namedExportsOrder:()=>Q,default:()=>G}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=H((()=>{ne(),P(),V(),a(),v(),{expect:U,userEvent:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/ChatReactions`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},K={render:e=>({components:{D1ChatReactions:N},setup:()=>({args:e}),template:`
      <D1ChatReactions v-bind="args" :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]"/>
    `}),play:async({canvasElement:e})=>{let m=e.querySelector(`.d1-chatReactions`);await U(m).toBeInTheDocument(),await U(m?.querySelectorAll(`.d1-chatReactions__item`).length).toBe(2)}},q={name:`Кнопка добавления`,render:()=>({components:{D1ChatReactions:N},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await U(e.querySelector(`.d1-chatReactions__add`)).toBeInTheDocument()}},J={name:`Событие: select`,render:()=>({components:{D1ChatReactions:N},setup(){let e=_(``);return{result:e,onSelect:(m,p)=>{e.value=`${m} ${p}`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" @select="onSelect"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let m=e.querySelectorAll(`.d1-chatReactions__item`);await W.click(m[1]),await U(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`❤️ true`)}},Y={name:`Событие: add`,render:()=>({components:{D1ChatReactions:N},setup(){let e=_(0);return{count:e,onAdd:()=>{e.value++}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable @add="onAdd"/>
          <div class="wiki-storybook-card">Pressed: <span data-testid="result">{{ count }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await W.click(e.querySelector(`.d1-chatReactions__add`)),await U(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},X={name:`Слот`,render:()=>({components:{D1ChatReactions:N},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]">
            <span data-testid="slot">Who reacted</span>
          </D1ChatReactions>
        </div>
      
    `}),play:async({canvasElement:e})=>{await U(e.querySelector(`[data-testid="slot"]`)).toBeInTheDocument()}},Z={name:`Тест: Нулевой счётчик, отключение и пустой список`,render:()=>({components:{D1ChatReactions:N},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 1 }, { value: '😢', count: 0 }]" addable disabled/>
          <D1ChatReactions :list="[]"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let m=e.querySelectorAll(`.d1-chatReactions`);await U(m[0]?.querySelectorAll(`.d1-chatReactions__item`).length).toBe(1),await U(m[0]?.querySelector(`.d1-chatReactions__add`)).toBeDisabled(),await U(m[1]?.querySelectorAll(`.d1-chatReactions__item`).length??0).toBe(0)}},Q=[`ChatReactions`,`ChatReactionsAddable`,`ChatReactionsEventSelect`,`ChatReactionsEventAdd`,`ChatReactionsSlots`,`ChatReactionsTestStates`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatReactions },
    setup: () => ({ args }),
    template: \`
      <D1ChatReactions v-bind="args" :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatReactions')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('.d1-chatReactions__item').length).toBe(2)
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка добавления',
  render: () => ({
    components: { D1ChatReactions },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-chatReactions__add')).toBeInTheDocument()
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Событие: select',
  render: () => ({
    components: { D1ChatReactions },
    setup() {
      const result = ref('')
      const onSelect = (value: string, selected: boolean) => {
        result.value = \`\${value} \${selected}\`
      }

      return { result, onSelect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" @select="onSelect"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatReactions__item')
    await userEvent.click(items[1] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('❤️ true')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие: add',
  render: () => ({
    components: { D1ChatReactions },
    setup() {
      const count = ref(0)
      const onAdd = () => {
        count.value++
      }

      return { count, onAdd }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable @add="onAdd"/>
          <div class="wiki-storybook-card">Pressed: <span data-testid="result">{{ count }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-chatReactions__add') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Слот',
  render: () => ({
    components: { D1ChatReactions },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]">
            <span data-testid="slot">Who reacted</span>
          </D1ChatReactions>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="slot"]')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Нулевой счётчик, отключение и пустой список',
  render: () => ({
    components: { D1ChatReactions },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 1 }, { value: '😢', count: 0 }]" addable disabled/>
          <D1ChatReactions :list="[]"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatReactions')
    await expect(items[0]?.querySelectorAll('.d1-chatReactions__item').length).toBe(1)
    await expect(items[0]?.querySelector('.d1-chatReactions__add')).toBeDisabled()
    await expect(items[1]?.querySelectorAll('.d1-chatReactions__item').length ?? 0).toBe(0)
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{X as a,B as c,J as i,V as l,q as n,m as o,Y as r,$ as s,K as t};