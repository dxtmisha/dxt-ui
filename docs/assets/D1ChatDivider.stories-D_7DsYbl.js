import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as g,O,V,Vn as a,Yn as C,b,dr as c,fr as l,i,or as w,rr as x,vi as p,yi as m}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n,t as _}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as v,t as y}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{d,f,n as S,o,s,t as T}from"./wiki-DYkaeY2K.js";var E,D,h;function k(){return(k=e((()=>{b(),_(),y(),a(),E=class extends i{constructorItems={text:v.getConstrItem(this.props)};get binds(){return this.slots?.default&&!this.getLabel()?{}:{...n.role(`separator`),...n.label(this.getLabel())}}get slotData(){return{label:this.getLabel()}}getLabel(){return g(this.props.label)?this.props.label:this.props.type===`unread`?this.i(`text`).unreadMessages:void 0}},D=class extends O{item;constructor(e,r,g,O=E){super(e,r,g),this.item=this.createLogic(O)}renderLabel=()=>{let e=this.slots?.default,r=e?e(this.item.slotData):this.item.getLabel();return r?[w(`span`,{key:`label`,class:this.classes?.value.label},r)]:[]};initClasses(){return{main:{},label:this.naming.getSubClass(`label`)}}initRender(){return w(`div`,l(this.item.binds,this.getAttrs(),this.getRootBindings()),this.renderLabel())}},h={type:`date`}})))()}var A,j;function M(){return(M=e((()=>{k(),A={type:[`date`,`unread`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},j={...h,type:`date`}})))()}var N;function P(){return(P=e((()=>{a(),b(),k(),M(),N=x({name:`D1ChatDivider`,inheritAttrs:!1,__name:`D1ChatDivider`,props:c({textUnreadMessages:{type:[String,Function]},label:{},type:{},palette:{}},j),setup(e,{expose:r,emit:g}){let O=e,a=C(()=>({main:{"d1-chatDivider":!0,[`d1-chatDivider--type--${O.type}`]:V(A.type,O.type),[`d1-palette d1-palette--${O.palette}`]:V(A.palette,O.palette)}})),b=C(()=>({})),c=new D(`d1.chatDivider`,O,{emits:g,classes:a,styles:b}),l=c.render();return r(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function u(){return(u=e((()=>{T(),M(),L=[{name:`label`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`textUnreadMessages`,type:`TextValue`},{name:`type`,type:`string`,option:[`date`,`unread`]}],R=[{name:`default`,description:`Custom divider label / Пользовательская подпись разделителя`,properties:[{name:`props`,type:`(ChatDividerSlotData) | undefined`}]}],z=[],B={component:`ChatDivider`,props:L,slots:R,events:z,defaults:j,wikiDesign:S}})))()}var H;function U(){return(U=e((()=>{f(),o(),u(),H=new d(B.component,B.props,B.defaults,B.wikiDesign,s,t)})))()}var W=r({ChatDivider:()=>q,ChatDividerSlots:()=>Y,ChatDividerTestLabel:()=>X,ChatDividerType:()=>J,__namedExportsOrder:()=>Z,default:()=>K}),G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{p(),I(),U(),m(),{expect:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/ChatDivider`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},q={render:e=>({components:{D1ChatDivider:F},setup:()=>({args:e}),template:`
      <D1ChatDivider v-bind="args" label="Today"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-chatDivider`);await G(r).toHaveAttribute(`role`,`separator`),await G(r).toHaveTextContent(`Today`)}},J={name:`Дата и непрочитанные`,render:()=>({components:{D1ChatDivider:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider label="Yesterday"/>
          <D1ChatDivider type="unread"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-chatDivider`);await G(r.length).toBe(2),await G(r[0]).toHaveTextContent(`Yesterday`),await G(r[1]).toHaveClass(`d1-chatDivider--type--unread`),await G(r[1]).toHaveTextContent(`New messages`)}},Y={name:`Слот`,render:()=>({components:{D1ChatDivider:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider>
            <strong>Chat started</strong>
          </D1ChatDivider>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-chatDivider`);await G(r?.querySelector(`strong`)).toHaveTextContent(`Chat started`)}},X={name:`Тест: Свой текст непрочитанных и пустой разделитель`,render:()=>({components:{D1ChatDivider:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider type="unread" label="5 new messages"/>
          <D1ChatDivider/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-chatDivider`);await G(r[0]).toHaveTextContent(`5 new messages`),await G(r[1]?.querySelector(`.d1-chatDivider__label`)).not.toBeInTheDocument()}},Z=[`ChatDivider`,`ChatDividerType`,`ChatDividerSlots`,`ChatDividerTestLabel`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatDivider },
    setup: () => ({ args }),
    template: \`
      <D1ChatDivider v-bind="args" label="Today"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatDivider')
    await expect(component).toHaveAttribute('role', 'separator')
    await expect(component).toHaveTextContent('Today')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Дата и непрочитанные',
  render: () => ({
    components: { D1ChatDivider },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider label="Yesterday"/>
          <D1ChatDivider type="unread"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatDivider')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('Yesterday')
    await expect(items[1]).toHaveClass('d1-chatDivider--type--unread')
    await expect(items[1]).toHaveTextContent('New messages')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Слот',
  render: () => ({
    components: { D1ChatDivider },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider>
            <strong>Chat started</strong>
          </D1ChatDivider>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatDivider')
    await expect(component?.querySelector('strong')).toHaveTextContent('Chat started')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Свой текст непрочитанных и пустой разделитель',
  render: () => ({
    components: { D1ChatDivider },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider type="unread" label="5 new messages"/>
          <D1ChatDivider/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatDivider')
    await expect(items[0]).toHaveTextContent('5 new messages')
    await expect(items[1]?.querySelector('.d1-chatDivider__label')).not.toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}}})))()}export{Q as a,W as i,Y as n,H as o,J as r,U as s,q as t};