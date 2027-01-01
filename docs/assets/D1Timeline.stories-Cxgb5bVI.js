import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as y,Gt as r,O,V,Vn as o,Yn as s,a,b,dr as u,fr as d,i,jn as p,ln as ee,or as m,rr as h,vi as g,yi as _}from"./iframe-iCmjGDZ9.js";import{t as v}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n,t as l}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as x,t as S}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{n as C,t as te}from"./SkeletonInclude-Dwxu1AHn-D-M0vedI.js";import{d as ne,f as re,n as ie,o as ae,s as oe,t as se}from"./wiki-DYkaeY2K.js";import{n as ce,t as le}from"./Icon-0hP5yHgO.js";import{n as w,t as T}from"./D1Skeleton-Th4b0LdO.js";var E,D,f;function k(){return(k=W((()=>{b(),l(),S(),C(),o(),E=class extends i{constructorItems={skeleton:te.getConstrItem(this.props,this.naming),text:x.getConstrItem(this.props)};get aria(){return n.label(this.props.ariaLabel)}get binds(){return{...this.aria,...this.props.direction===`horizontal`?{tabindex:0}:{}}}get classes(){return{}}isItemActive(e){return!!e.active||e.status===`active`}hasPending(){return!!this.props.pending||!!this.slots?.pending}getItemAria(e){return this.isItemActive(e)?n.current(`step`):{}}getItemClasses(e,t,y){let r=this.getItemStatus(e);return{[this.naming.getStatusClass(`status`,r)]:!0,[this.naming.getStatusClass(`active`)]:this.isItemActive(e),[this.naming.getStatusClass(`last`)]:y,[this.naming.getStatusClass(`odd`)]:t%2==1}}getItems(){let e=p(this.props.items)?this.props.items:[];return this.props.reverse?[...e].reverse():[...e]}getItemStatus(e){return e.status?e.status:e.active?`active`:`default`}getPendingAria(){return this.slots?.pending||r(this.getPendingLabel())?{}:n.label(this.i(`text`).loading)}getPendingClasses(e=!0){return{[this.naming.getStatusClass(`last`)]:e}}getPendingLabel(){return y(this.props.pending)?this.props.pending:``}getSkeletonClass(e){return this.callInstance(`skeleton`,t=>this.props.isSkeleton?{[t.classesSkeleton[e]]:!0}:{},{})}getSlotData(e,t,y){return{index:t,item:e,status:this.getItemStatus(e),active:this.isItemActive(e),isLast:y}}},D=class extends O{item;constructor(e,t,y,r=E){super(e,t,y),this.item=this.createLogic(r)}renderItem=(e,t,y,O)=>{let V=t===y-1&&!O,o=!ee(e.id)&&e.id!==``?`item-${e.id}`:`index-${t}`,s=this.item.getSlotData(e,t,V),b=this.item.getItemAria(e),u=[this.classes?.value.item,this.item.getItemClasses(e,t,V)];if(this.slots?.item)return m(`li`,{key:o,class:u,...b},[this.slots.item(s)]);let i=!!this.slots?.dot,p=r(e.icon),h=this.slots?.dot?[this.slots.dot(s)]:p?this.components?.render(`icon`,a(e.icon,d(this.props.iconAttrs??{},n.hidden()),`icon`))??[]:[],g=this.item.getSkeletonClass(`classText`),_=this.item.getSkeletonClass(`classTextVariant`),v=this.item.getSkeletonClass(`classBackground`),l=this.slots?.timestamp?[m(`time`,{class:[this.classes?.value.timestamp,_]},[this.slots.timestamp(s)])]:r(e.timestamp)?[m(`time`,{class:[this.classes?.value.timestamp,_]},e.timestamp)]:[],x=this.slots?.label?[m(`div`,{class:[this.classes?.value.label,g]},[this.slots.label(s)])]:[m(`div`,{class:[this.classes?.value.label,g]},e.label)],S=r(e.caption)?[m(`div`,{class:[this.classes?.value.caption,_]},e.caption)]:[],C=this.slots?.description?[m(`div`,{class:[this.classes?.value.description,_]},[this.slots.description(s)])]:r(e.description)?[m(`div`,{class:[this.classes?.value.description,_]},e.description)]:[];return m(`li`,{key:o,class:u,...b},[m(`div`,{class:this.classes?.value.rail},[m(`span`,{class:[p||i?this.classes?.value.icon:this.classes?.value.dot,v],...i?{}:n.hidden()},h),...V?[]:[m(`span`,{class:[this.classes?.value.connector,this.item.getSkeletonClass(`classBorder`)],...n.hidden()})]]),m(`div`,{class:this.classes?.value.content},[m(`div`,{class:this.classes?.value.header},[...x,...l]),...S,...C])])};renderPending=(e=!0)=>{if(!this.item.hasPending())return[];let t=this.item.getPendingLabel(),y=!!this.slots?.pending||r(t),O=this.item.getSkeletonClass(`classBackground`),V=this.item.getSkeletonClass(`classText`);return[m(`li`,{key:`pending`,class:[this.classes?.value.item,this.classes?.value.pending,this.item.getPendingClasses(e)],...this.item.getPendingAria()},[m(`div`,{class:this.classes?.value.rail},[m(`span`,{class:[this.classes?.value.dot,O],...n.hidden()}),...e?[]:[m(`span`,{class:[this.classes?.value.connector,this.item.getSkeletonClass(`classBorder`)],...n.hidden()})]]),...y?[m(`div`,{class:this.classes?.value.content},[...this.slots?.pending?[this.slots.pending()]:[m(`div`,{class:[this.classes?.value.label,V]},t)]])]:[]])]};initClasses(){return{main:this.item.classes,list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),rail:this.naming.getSubClass(`rail`),dot:this.naming.getSubClass(`dot`),icon:this.naming.getSubClass(`icon`),connector:this.naming.getSubClass(`connector`),content:this.naming.getSubClass(`content`),header:this.naming.getSubClass(`header`),timestamp:this.naming.getSubClass(`timestamp`),label:this.naming.getSubClass(`label`),caption:this.naming.getSubClass(`caption`),description:this.naming.getSubClass(`description`),pending:this.naming.getSubClass(`pending`)}}initRender(){let e=this.item.getItems(),t=this.item.hasPending(),y=!!this.props.reverse&&t,r=t&&!y,O=y?[...this.renderPending(e.length===0),...e.map((t,y)=>this.renderItem(t,y,e.length,!1))]:[...e.map((t,y)=>this.renderItem(t,y,e.length,r)),...this.renderPending(!0)];return this.initSlot(`default`,O),m(`ol`,d(this.getAttrs(),this.item.binds,{ref:this.element,class:[this.classes?.value.main,this.classes?.value.list],style:this.styles?.value}),O)}},f={direction:`vertical`,align:`start`}})))()}var A,j;function M(){return(M=W((()=>{k(),A={direction:[`vertical`,`horizontal`],align:[`start`,`alternate`,`end`],size:[`sm`,`md`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},j={...f,direction:`vertical`,align:`start`,size:`md`}})))()}var N;function P(){return(P=W((()=>{o(),b(),k(),ce(),M(),N=h({name:`D1Timeline`,inheritAttrs:!1,__name:`D1Timeline`,props:u({ariaLabel:{},isSkeleton:{type:Boolean},textLoading:{type:[String,Function]},items:{},reverse:{type:Boolean},pending:{type:[Boolean,String]},iconAttrs:{},direction:{},align:{},compact:{type:Boolean},size:{},palette:{}},j),setup(e,{expose:t,emit:y}){let r=e,O=s(()=>({main:{"d1-timeline":!0,[`d1-timeline--direction--${r.direction}`]:V(A.direction,r.direction),[`d1-timeline--align--${r.align}`]:V(A.align,r.align),"d1-timeline--compact":r.compact,[`d1-timeline--size--${r.size}`]:V(A.size,r.size),[`d1-palette d1-palette--${r.palette}`]:V(A.palette,r.palette)}})),o=s(()=>({})),a=new D(`d1.timeline`,r,{emits:y,classes:O,styles:o,components:{icon:le}}),b=a.render();return t(a.expose()),b}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function c(){return(c=W((()=>{se(),M(),L=[{name:`align`,type:`string`,option:[`start`,`alternate`,`end`]},{name:`ariaLabel`,type:`string`},{name:`compact`,type:`boolean`},{name:`direction`,type:`string`,option:[`vertical`,`horizontal`]},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`items`,type:`readonly TimelineItem[]`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`pending`,type:`string | boolean`},{name:`reverse`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`]},{name:`textLoading`,type:`TextValue`}],R=[{name:`default`,description:`Default slot appended inside the list after items / Основной слот внутри списка после записей`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Custom description slot / Пользовательский слот описания`,properties:[{name:`props`,type:`(TimelineSlotData) | undefined`}]},{name:`dot`,description:`Custom dot/node slot / Пользовательский слот маркера узла`,properties:[{name:`props`,type:`(TimelineSlotData) | undefined`}]},{name:`item`,description:`Custom full item slot / Пользовательский слот записи целиком`,properties:[{name:`props`,type:`(TimelineSlotData) | undefined`}]},{name:`label`,description:`Custom label slot / Пользовательский слот заголовка`,properties:[{name:`props`,type:`(TimelineSlotData) | undefined`}]},{name:`pending`,description:`Custom pending item content slot / Пользовательский слот ожидающего элемента`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`timestamp`,description:`Custom timestamp slot / Пользовательский слот времени`,properties:[{name:`props`,type:`(TimelineSlotData) | undefined`}]}],z=[],B={component:`Timeline`,props:L,slots:R,events:z,defaults:j,wikiDesign:ie}})))()}var H;function U(){return(U=W((()=>{re(),ae(),c(),H=new ne(B.component,B.props,B.defaults,B.wikiDesign,oe,v)})))()}var t=e({Timeline:()=>J,TimelineAlignments:()=>Y,TimelinePendingAndReverse:()=>X,TimelineTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{g(),I(),U(),w(),_(),{expect:G,within:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Timeline`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1Timeline:F},setup:()=>({args:e}),template:`
      <D1Timeline
      v-bind="args"
      :items="[
        { label: 'Order placed', timestamp: '09:15', status: 'success' },
        { label: 'Packed at warehouse', timestamp: '11:40', status: 'active' },
        { label: 'Out for delivery', status: 'muted' }
      ]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-timeline`);await G(t).toBeInTheDocument(),await G(t?.tagName).toBe(`OL`),await G(t?.querySelectorAll(`li`).length).toBe(3),await G(t?.querySelector(`[aria-current="step"]`)).toHaveTextContent(`Packed at warehouse`)}},Y={name:`Выравнивание (start, alternate, end) и горизонтальный режим`,render:()=>({components:{D1Timeline:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="timeline-alternate">
            <D1Timeline
              align="alternate"
              :items="[
                { label: 'Ordered', timestamp: '10:00', status: 'success' },
                { label: 'Packed', timestamp: '12:30', status: 'success' },
                { label: 'In transit', timestamp: '15:00', status: 'active' }
              ]"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="timeline-horizontal">
            <D1Timeline
              direction="horizontal"
              :items="[
                { label: 'Placed', timestamp: 'Day 1', status: 'success' },
                { label: 'Shipped', timestamp: 'Day 2', status: 'active' },
                { label: 'Delivered', timestamp: 'Day 3', status: 'muted' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`timeline-alternate`).querySelector(`.d1-timeline`)).toHaveClass(`d1-timeline--align--alternate`),await G(t.getByTestId(`timeline-horizontal`).querySelector(`.d1-timeline`)).toHaveClass(`d1-timeline--direction--horizontal`)}},X={name:`Ожидающий узел, обратный порядок и компактность`,render:()=>({components:{D1Timeline:F},template:`
        
        <div class="wiki-storybook-card" data-testid="timeline-pending">
          <D1Timeline
            reverse
            compact
            pending="Waiting for courier pickup..."
            :items="[
              { label: 'Order created', timestamp: '09:00', status: 'success' },
              { label: 'Quality check', timestamp: '10:15', status: 'warning' },
              { label: 'Ready for pickup', timestamp: '11:00', status: 'active' }
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e).getByTestId(`timeline-pending`).querySelector(`.d1-timeline`);await G(t).toHaveClass(`d1-timeline--compact`),await G(t?.querySelector(`.d1-timeline__pending`)).toHaveTextContent(`Waiting for courier pickup...`),await G(t?.querySelectorAll(`li`)[0]).toHaveTextContent(`Waiting for courier pickup...`),await G(t?.querySelectorAll(`li`)[1]).toHaveTextContent(`Ready for pickup`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Timeline:F,D1Skeleton:T},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Timeline is-skeleton :items="[{ label: 'Ordered', status: 'success' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Timeline :items="[{ label: 'Ordered', status: 'success' }]" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await G(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`Timeline`,`TimelineAlignments`,`TimelinePendingAndReverse`,`TimelineTestSkeleton`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Timeline },
    setup: () => ({ args }),
    template: \`
      <D1Timeline
      v-bind="args"
      :items="[
        { label: 'Order placed', timestamp: '09:15', status: 'success' },
        { label: 'Packed at warehouse', timestamp: '11:40', status: 'active' },
        { label: 'Out for delivery', status: 'muted' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-timeline')
    await expect(root).toBeInTheDocument()
    await expect(root?.tagName).toBe('OL')
    await expect(root?.querySelectorAll('li').length).toBe(3)
    await expect(root?.querySelector('[aria-current="step"]')).toHaveTextContent('Packed at warehouse')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Выравнивание (start, alternate, end) и горизонтальный режим',
  render: () => ({
    components: { D1Timeline },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="timeline-alternate">
            <D1Timeline
              align="alternate"
              :items="[
                { label: 'Ordered', timestamp: '10:00', status: 'success' },
                { label: 'Packed', timestamp: '12:30', status: 'success' },
                { label: 'In transit', timestamp: '15:00', status: 'active' }
              ]"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="timeline-horizontal">
            <D1Timeline
              direction="horizontal"
              :items="[
                { label: 'Placed', timestamp: 'Day 1', status: 'success' },
                { label: 'Shipped', timestamp: 'Day 2', status: 'active' },
                { label: 'Delivered', timestamp: 'Day 3', status: 'muted' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('timeline-alternate').querySelector('.d1-timeline')).toHaveClass('d1-timeline--align--alternate')
    await expect(canvas.getByTestId('timeline-horizontal').querySelector('.d1-timeline')).toHaveClass('d1-timeline--direction--horizontal')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Ожидающий узел, обратный порядок и компактность',
  render: () => ({
    components: { D1Timeline },
    template: \`
        
        <div class="wiki-storybook-card" data-testid="timeline-pending">
          <D1Timeline
            reverse
            compact
            pending="Waiting for courier pickup..."
            :items="[
              { label: 'Order created', timestamp: '09:00', status: 'success' },
              { label: 'Quality check', timestamp: '10:15', status: 'warning' },
              { label: 'Ready for pickup', timestamp: '11:00', status: 'active' }
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('timeline-pending').querySelector('.d1-timeline')
    await expect(root).toHaveClass('d1-timeline--compact')
    await expect(root?.querySelector('.d1-timeline__pending')).toHaveTextContent('Waiting for courier pickup...')
    await expect(root?.querySelectorAll('li')[0]).toHaveTextContent('Waiting for courier pickup...')
    await expect(root?.querySelectorAll('li')[1]).toHaveTextContent('Ready for pickup')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Timeline, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Timeline is-skeleton :items="[{ label: 'Ordered', status: 'success' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Timeline :items="[{ label: 'Ordered', status: 'success' }]" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,H as o,Y as r,U as s,t};