import{n as s,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Gt as r,O as i,Pr as u,Tn as o,V,Vn as c,Yn as l,a,b,bi as f,dr as p,fr as m,i as h,or as g,rr as _,un as v,yi as ee,yn as te}from"./iframe-DcaNqZNv.js";import{n as ne}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as y,t as re}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as ie,t as d}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as ae,t as oe}from"./EnabledInclude-DhOm4h2O-CKGgPmp-.js";import{n as se,t as ce}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as le,t as ue}from"./ModelValueInclude-1tvOZe2t-DVauTJhJ.js";import{d as de,f as et,l as tt,n as nt,o as rt,t as it}from"./wiki-_4Is9OVk.js";import{n as x,t as at}from"./Icon-nMBRmcMw.js";import{n as ot,t as st}from"./D1Skeleton-D8JGZ40E.js";var S,C,w,T;function E(){return(E=s((()=>{c(),b(),re(),ae(),ue(),d(),se(),S=class{props;enabled;model;emits;constructor(e,t,n,r){this.props=e,this.enabled=t,this.model=n,this.emits=r}isActive(e){return e===this.getCurrent()}isItemClickable(e){return!(!this.getItem(e)||!this.props.clickable||!this.enabled().isEnabled||this.isItemDisabled(e)||this.props.linear&&e>this.getCurrent())}isItemDisabled(e){let t=this.getItem(e);return this.enabled().isDisabled||!!t?.disabled}getCurrent(){let e=this.getItems();if(e.length===0)return 0;let t=this.model().get()??this.props.modelValue??this.props.value??0,n=Number.isFinite(t)?Math.floor(t):0;return Math.min(e.length-1,Math.max(0,n))}getItem(e){return this.getItems()[e]}getItems(){return this.props.items??[]}getItemStatus(e){let t=this.getItem(e);if(t?.status)return t.status;let n=this.getCurrent();return e<n?`finish`:e===n?this.props.status??`process`:`wait`}setCurrent(e){let t=this.getItems();if(t.length===0)return 0;if(!this.enabled().isEnabled||Number.isNaN(e))return this.getCurrent();let n=Math.min(t.length-1,Math.max(0,Math.floor(e))),r=this.getCurrent(),i=t[n];if(!i||i.disabled)return r;if(n!==r){this.model().set(n);let e={index:n,item:i,status:this.getItemStatus(n)};this.emits?.(`change`,n,e)}return n}next(){let e=this.getItems(),t=this.getCurrent();for(let n=t+1;n<e.length;n++)if(!e[n]?.disabled)return this.setCurrent(n);return t}previous(){let e=this.getItems(),t=this.getCurrent();for(let n=t-1;n>=0;n--)if(!e[n]?.disabled)return this.setCurrent(n);return t}select(e){let t=this.getItem(e);if(!t||!this.isItemClickable(e))return;let n={index:e,item:t,status:this.getItemStatus(e)};this.emits?.(`click`,e,n),this.setCurrent(e)}},C=class extends h{constructorItems={enabled:{item:oe,parameters:()=>[this.props]},model:{item:le,parameters:()=>[`value`,this.emits,void 0,l(()=>{let e=this.props.modelValue??this.props.value;return e!==void 0&&Number.isFinite(e)?Math.floor(e):void 0}),()=>this.props.readonly]},skeleton:ce.getConstrItem(this.props,this.naming),state:{item:S,parameters:()=>[this.props,()=>this.i(`enabled`),()=>this.i(`model`),this.emits]},text:ie.getConstrItem(this.props)};get aria(){return y.label(this.props.ariaLabel??this.i(`text`).navigation)}get binds(){return this.aria}getItemAria(e){let t=this.i(`state`),n=t.getItemStatus(e);return{...t.isActive(e)?y.current(`step`):{},...n===`error`?y.invalid(!0):{}}}getItemButtonBinds(e){let t=this.i(`state`),n=this.i(`enabled`),r=!!(this.props.linear&&e>t.getCurrent()),i=t.isItemDisabled(e)||r;return{type:`button`,disabled:i,...n.isReadonly&&!i?y.disabled(!0):{},onClick:()=>t.select(e),onKeydown:t=>this.onKeydown(t,e)}}getItemClasses(e){let t=this.i(`state`),n=t.getItemStatus(e);return{[this.naming.getStatusClass(`status`,n)]:!0,[this.naming.getStatusClass(`active`)]:t.isActive(e),[this.naming.getStatusClass(`disabled`)]:t.isItemDisabled(e),[this.naming.getStatusClass(`clickable`)]:t.isItemClickable(e)}}getItemIcon(e,t){if(this.props.dot)return;if(e.icon)return e.icon;let n=this.i(`state`).getItemStatus(t);if(n===`finish`)return this.props.iconFinish;if(n===`error`)return this.props.iconError}getItemStatusText(e){if(e===`error`)return this.i(`text`).error;if(e===`finish`)return this.i(`text`).completed}getSkeletonClass(e){return this.callInstance(`skeleton`,t=>this.props.isSkeleton?{[t.classesSkeleton[e]]:!0}:{},{})}getSlotData(e,t){let n=this.i(`state`),r=n.getItemStatus(t);return{index:t,item:e,status:r,active:n.isActive(t),completed:r===`finish`,disabled:n.isItemDisabled(t),clickable:n.isItemClickable(t),select:()=>n.select(t)}}getEdgeClickableIndex(e){let t=this.i(`state`),n=t.getItems().length;if(e){for(let e=n-1;e>=0;e--)if(t.isItemClickable(e))return e}else for(let e=0;e<n;e++)if(t.isItemClickable(e))return e}getNextClickableIndex(e,t){let n=this.i(`state`),r=n.getItems().length;for(let i=e+t;i>=0&&i<r;i+=t)if(n.isItemClickable(i))return i}onKeydown(e,t){let r=this.i(`state`),i=r.getItems();if(e.isComposing||n(e)||i.length===0||!this.props.clickable)return;let u=v(this.element.value),V;switch(e.key){case`ArrowRight`:V=this.getNextClickableIndex(t,u?-1:1);break;case`ArrowLeft`:V=this.getNextClickableIndex(t,u?1:-1);break;case`ArrowDown`:V=this.getNextClickableIndex(t,1);break;case`ArrowUp`:V=this.getNextClickableIndex(t,-1);break;case`Home`:V=this.getEdgeClickableIndex(!1);break;case`End`:V=this.getEdgeClickableIndex(!0);break;default:return}V!==void 0&&V!==t&&(e.preventDefault(),r.select(V),o()&&this.element.value&&this.element.value.querySelectorAll(`button.${this.naming.getSubClass(`button`)}`)[V]?.focus())}},w=class extends i{item;constructor(e,t,n,r=C){super(e,t,n),this.item=this.createLogic(r)}renderIndicator=(e,t)=>{let n=[this.classes?.value.indicator,this.item.getSkeletonClass(`classBackground`)];if(this.slots?.indicator)return g(`span`,{class:n,...y.hidden()},[this.slots.indicator(t)]);if(this.props.dot)return g(`span`,{class:n,...y.hidden()});let r=this.item.getItemIcon(e,t.index);return r?g(`span`,{class:n,...y.hidden()},this.components?.render(`icon`,a(r,m(this.props.iconAttrs??{},{class:this.classes?.value.icon}),`icon`))??[]):g(`span`,{class:n,...y.hidden()},[g(`span`,{class:this.classes?.value.number},String(t.index+1))])};renderItem=(e,t,n)=>{let i=this.item.getSlotData(e,t),u=t===n-1,o=te(e.value)?`value-${e.value}`:`index-${t}`,V=this.item.getItemAria(t),c=[this.classes?.value.item,this.item.getItemClasses(t)];if(this.slots?.item)return g(`li`,{key:o,class:c,...V},[this.slots.item(i)]);let l=this.slots?.label?[this.slots.label(i)]:[e.label],a=this.slots?.description?[this.slots.description(i)]:r(e.description)?[e.description]:[],b=this.item.getItemStatusText(i.status),f=b?` (${b})`:``,p=this.item.getSkeletonClass(`classText`),h=this.item.getSkeletonClass(`classTextVariant`),_=[this.renderIndicator(e,i),g(`span`,{class:this.classes?.value.content},[g(`span`,{class:[this.classes?.value.label,p]},[...l,...f?[g(`span`,{class:this.naming.getStatusClass(`srOnly`)},f)]:[]]),...r(e.caption)?[g(`span`,{class:[this.classes?.value.caption,h]},e.caption)]:[],...a.length>0?[g(`span`,{class:[this.classes?.value.description,h]},a)]:[]])],v=this.props.clickable?g(`button`,m({class:this.classes?.value.button},this.item.getItemButtonBinds(t)),_):g(`div`,{class:this.classes?.value.button},_);return g(`li`,{key:o,class:c,...V},[v,...u?[]:[g(`span`,{class:[this.classes?.value.connector,this.item.getSkeletonClass(`classBorder`)],...y.hidden()})]])};initClasses(){return{main:{},list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),button:this.naming.getSubClass(`button`),indicator:this.naming.getSubClass(`indicator`),number:this.naming.getSubClass(`number`),icon:this.naming.getSubClass(`icon`),content:this.naming.getSubClass(`content`),label:this.naming.getSubClass(`label`),caption:this.naming.getSubClass(`caption`),description:this.naming.getSubClass(`description`),connector:this.naming.getSubClass(`connector`)}}initExpose(){return{getCurrent:()=>this.item.i(`state`).getCurrent(),setCurrent:e=>this.item.i(`state`).setCurrent(e),next:()=>this.item.i(`state`).next(),previous:()=>this.item.i(`state`).previous()}}initRender(){let e=this.item.i(`state`).getItems(),t=[g(`ol`,this.getKeyClass(`list`),e.map((t,n)=>this.renderItem(t,n,e.length)))];return this.initSlot(`default`,t),g(`nav`,m(this.getAttrs(),this.item.binds,this.getRootBindings()),t)}},T={value:0,iconFinish:`check`,iconError:`close`,direction:`horizontal`,labelPlacement:`horizontal`}})))()}var D,O;function k(){return(k=s((()=>{E(),D={direction:[`horizontal`,`vertical`],labelPlacement:[`horizontal`,`vertical`],size:[`sm`,`md`,`lg`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},O={...T,direction:`horizontal`,labelPlacement:`horizontal`,size:`md`}})))()}var A;function j(){return(j=s((()=>{c(),b(),E(),x(),k(),A=_({name:`D1Steps`,inheritAttrs:!1,__name:`D1Steps`,props:p({ariaLabel:{},readonly:{type:Boolean},disabled:{type:Boolean},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},isSkeleton:{type:Boolean},textCompleted:{type:[String,Function]},textError:{type:[String,Function]},textNavigation:{type:[String,Function]},value:{},items:{},status:{},linear:{type:Boolean},iconFinish:{},iconError:{},iconAttrs:{},direction:{},labelPlacement:{},clickable:{type:Boolean},dot:{type:Boolean},size:{},palette:{}},O),emits:[`update:value`,`update:modelValue`,`change`,`click`],setup(e,{expose:t,emit:n}){let r=e,i=l(()=>({main:{"d1-steps":!0,[`d1-steps--direction--${r.direction}`]:V(D.direction,r.direction),[`d1-steps--labelPlacement--${r.labelPlacement}`]:V(D.labelPlacement,r.labelPlacement),"d1-steps--clickable":r.clickable,"d1-steps--dot":r.dot,"d1-steps--disabled":r.disabled,"d1-steps--readonly":r.readonly,[`d1-steps--size--${r.size}`]:V(D.size,r.size),[`d1-palette d1-palette--${r.palette}`]:V(D.palette,r.palette)}})),u=l(()=>({})),o=new w(`d1.steps`,r,{emits:n,classes:i,styles:u,components:{icon:at}}),c=o.render();return t(o.expose()),c}})})))()}var M;function N(){return(N=s((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=s((()=>{it(),k(),P=[{name:`ariaLabel`,type:`string`},{name:`clickable`,type:`boolean`},{name:`direction`,type:`string`,option:[`horizontal`,`vertical`]},{name:`disabled`,type:`boolean`},{name:`dot`,type:`boolean`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconError`,type:`IconValue<IconProps>`},{name:`iconFinish`,type:`IconValue<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`items`,type:`readonly StepsItem<IconProps>[]`},{name:`labelPlacement`,type:`string`,option:[`horizontal`,`vertical`]},{name:`linear`,type:`boolean`},{name:`modelValue`,type:`number`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<number>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`status`,type:`string`,option:[`wait`,`process`,`finish`,`error`]},{name:`textCompleted`,type:`TextValue`},{name:`textError`,type:`TextValue`},{name:`textNavigation`,type:`TextValue`},{name:`value`,type:`number`}],F=[{name:`default`,description:`Additional content appended to the root / Дополнительное содержимое в корне`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Custom description slot / Пользовательский слот описания`,properties:[{name:`props`,type:`(StepsSlotData) | undefined`}]},{name:`indicator`,description:`Custom indicator slot / Пользовательский слот индикатора`,properties:[{name:`props`,type:`(StepsSlotData) | undefined`}]},{name:`item`,description:`Custom full step item slot / Пользовательский слот шага целиком`,properties:[{name:`props`,type:`(StepsSlotData) | undefined`}]},{name:`label`,description:`Custom label slot / Пользовательский слот заголовка`,properties:[{name:`props`,type:`(StepsSlotData) | undefined`}]}],I=[{name:`change`,description:`Emitted when the active step index changes / Испускается при смене активного шага`,properties:[{name:`index`,type:`number`},{name:`data`,type:`StepsEventData`}]},{name:`click`,description:`Emitted when a clickable step is activated / Испускается при нажатии на доступный шаг`,properties:[{name:`index`,type:`number`},{name:`data`,type:`StepsEventData`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],L={component:`Steps`,props:P,slots:F,events:I,defaults:O,wikiDesign:nt}})))()}var z;function B(){return(B=s((()=>{et(),rt(),R(),z=new de(L.component,L.props,L.defaults,L.wikiDesign,tt,ne)})))()}var t=e({Steps:()=>q,StepsClickable:()=>J,StepsTestSkeleton:()=>Z,StepsTestStates:()=>X,StepsVertical:()=>Y,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=s((()=>{ee(),N(),B(),ot(),c(),f(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Steps`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},q={render:e=>({components:{D1Steps:M},setup:()=>({args:e}),template:`
      <D1Steps
      v-bind="args"
      :value="1"
      :items="[
        { label: 'Cart', description: '3 items' },
        { label: 'Delivery', description: 'Choose address' },
        { label: 'Payment' },
        { label: 'Done' }
      ]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-steps`);await H(t).toBeInTheDocument(),await H(t?.tagName).toBe(`NAV`),await H(t?.querySelectorAll(`li`).length).toBe(4),await H(t?.querySelector(`[aria-current="step"]`)).toHaveTextContent(`Delivery`)}},J={name:`Кликабельная и линейная навигация`,render:()=>({components:{D1Steps:M},setup(){let e=u(2),t=u(`none`);return{activeStep:e,lastChange:t,items:[{label:`Cart`},{label:`Delivery`},{label:`Payment`},{label:`Done`}],onChange:(e,n)=>{t.value=String(e)+` (`+n.item.label+`)`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Steps
            v-model="activeStep"
            clickable
            linear
            :items="items"
            data-testid="steps-linear"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="steps-output">Step {{ activeStep }} | {{ lastChange }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`steps-linear`).querySelectorAll(`button`);await H(n[3]).toBeDisabled(),await W.click(n[0]),await G(async()=>{await H(t.getByTestId(`steps-output`)).toHaveTextContent(`Step 0`)})}},Y={name:`Вертикальная ориентация, режим точек и ошибка`,render:()=>({components:{D1Steps:M},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="steps-vertical">
            <D1Steps
              direction="vertical"
              :value="1"
              status="error"
              :items="[
                { label: 'Order created' },
                { label: 'Payment declined', description: 'Check card details' },
                { label: 'Confirmation' }
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="steps-dot">
            <D1Steps
              dot
              label-placement="vertical"
              :value="1"
              :items="[
                { label: 'Cart' },
                { label: 'Address' },
                { label: 'Pay' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`steps-vertical`).querySelector(`.d1-steps`),r=t.getByTestId(`steps-dot`).querySelector(`.d1-steps`);await H(n).toHaveClass(`d1-steps--direction--vertical`),await H(r).toHaveClass(`d1-steps--dot`),await H(r).toHaveClass(`d1-steps--labelPlacement--vertical`)}},X={name:`Тест: методы expose, disabled и readonly`,render:()=>({components:{D1Steps:M},setup(){let e=u(),t=u(0);return{stepsReference:e,stepValue:t,items:[{label:`One`},{label:`Two`},{label:`Three`}],goNext:()=>{t.value=e.value?.next()??0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Steps ref="stepsReference" clickable :items="items" data-testid="steps-exposed" />
          <button class="wiki-storybook-button" data-testid="steps-next" @click="goNext">Next</button>
          <div class="wiki-storybook-card" data-testid="steps-expose-output">{{ stepValue }}</div>
          <D1Steps disabled clickable :items="items" data-testid="steps-disabled" />
          <D1Steps readonly clickable :items="items" data-testid="steps-readonly" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await W.click(t.getByTestId(`steps-next`)),await G(async()=>{await H(t.getByTestId(`steps-expose-output`)).toHaveTextContent(`1`)}),await H(t.getByTestId(`steps-disabled`)).toHaveClass(`d1-steps--disabled`),await H(t.getByTestId(`steps-readonly`)).toHaveClass(`d1-steps--readonly`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Steps:M,D1Skeleton:st},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Steps is-skeleton :items="[{ label: 'One' }, { label: 'Two' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Steps :items="[{ label: 'One' }, { label: 'Two' }]" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await H(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`Steps`,`StepsClickable`,`StepsVertical`,`StepsTestStates`,`StepsTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Steps },
    setup: () => ({ args }),
    template: \`
      <D1Steps
      v-bind="args"
      :value="1"
      :items="[
        { label: 'Cart', description: '3 items' },
        { label: 'Delivery', description: 'Choose address' },
        { label: 'Payment' },
        { label: 'Done' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-steps')
    await expect(root).toBeInTheDocument()
    await expect(root?.tagName).toBe('NAV')
    await expect(root?.querySelectorAll('li').length).toBe(4)
    await expect(root?.querySelector('[aria-current="step"]')).toHaveTextContent('Delivery')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Кликабельная и линейная навигация',
  render: () => ({
    components: { D1Steps },
    setup() {
      const activeStep = ref(2)
      const lastChange = ref('none')
      const items = [
        { label: 'Cart' },
        { label: 'Delivery' },
        { label: 'Payment' },
        { label: 'Done' }
      ]
      const onChange = (index: number, data: StepsEventData) => {
        lastChange.value = String(index) + ' (' + data.item.label + ')'
      }
      return { activeStep, lastChange, items, onChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Steps
            v-model="activeStep"
            clickable
            linear
            :items="items"
            data-testid="steps-linear"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="steps-output">Step {{ activeStep }} | {{ lastChange }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const buttons = canvas.getByTestId('steps-linear').querySelectorAll('button')
    await expect(buttons[3]).toBeDisabled()
    await userEvent.click(buttons[0])
    await waitFor(async () => {
      await expect(canvas.getByTestId('steps-output')).toHaveTextContent('Step 0')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Вертикальная ориентация, режим точек и ошибка',
  render: () => ({
    components: { D1Steps },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="steps-vertical">
            <D1Steps
              direction="vertical"
              :value="1"
              status="error"
              :items="[
                { label: 'Order created' },
                { label: 'Payment declined', description: 'Check card details' },
                { label: 'Confirmation' }
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="steps-dot">
            <D1Steps
              dot
              label-placement="vertical"
              :value="1"
              :items="[
                { label: 'Cart' },
                { label: 'Address' },
                { label: 'Pay' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const verticalRoot = canvas.getByTestId('steps-vertical').querySelector('.d1-steps')
    const dotRoot = canvas.getByTestId('steps-dot').querySelector('.d1-steps')
    await expect(verticalRoot).toHaveClass('d1-steps--direction--vertical')
    await expect(dotRoot).toHaveClass('d1-steps--dot')
    await expect(dotRoot).toHaveClass('d1-steps--labelPlacement--vertical')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: методы expose, disabled и readonly',
  render: () => ({
    components: { D1Steps },
    setup() {
      const stepsReference = ref<StepsExposeType>()
      const stepValue = ref(0)
      const items = [{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]
      const goNext = () => {
        stepValue.value = stepsReference.value?.next() ?? 0
      }
      return { stepsReference, stepValue, items, goNext }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Steps ref="stepsReference" clickable :items="items" data-testid="steps-exposed" />
          <button class="wiki-storybook-button" data-testid="steps-next" @click="goNext">Next</button>
          <div class="wiki-storybook-card" data-testid="steps-expose-output">{{ stepValue }}</div>
          <D1Steps disabled clickable :items="items" data-testid="steps-disabled" />
          <D1Steps readonly clickable :items="items" data-testid="steps-readonly" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('steps-next'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('steps-expose-output')).toHaveTextContent('1')
    })
    await expect(canvas.getByTestId('steps-disabled')).toHaveClass('d1-steps--disabled')
    await expect(canvas.getByTestId('steps-readonly')).toHaveClass('d1-steps--readonly')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Steps, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Steps is-skeleton :items="[{ label: 'One' }, { label: 'Two' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Steps :items="[{ label: 'One' }, { label: 'Two' }]" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,q as n,z as o,J as r,B as s,t};