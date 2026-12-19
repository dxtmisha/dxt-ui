import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,F as i,Rn as a,Tn as o,at as s,bn as c,f as l,ft as u,gn as d,jn as ee,mn as f,s as p,u as m,vn as te,vr as ne,y as re,yr as ie}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as g,t as ae}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as oe,t as se}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as ce,t as le}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{n as _,t as v}from"./EnabledInclude-nCwjOf_B-D8jy_00d.js";import{n as y,t as b}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as ue,f as de,n as et,o as tt,s as nt,t as x}from"./wiki-DjMatuzr.js";var S,C,w,T,E,D,O;function k(){return(k=e((()=>{f(),l(),ae(),v(),oe(),le(),y(),S=function(e){return e.am=`am`,e.pm=`pm`,e}({}),C=class{enabled;eventClick;value;constructor(e,t,n){this.enabled=e,this.eventClick=t,this.value=n}onClick=e=>{e.stopPropagation();let t=e.currentTarget,n=e.target,r=t?.dataset?.value??n?.dataset?.value??n?.closest?.(`[data-value]`)?.dataset?.value;(r===S.am||r===S.pm)&&this.select(r,e)};onKeydown=e=>{if(!e.isComposing&&this.enabled().isEnabled)switch(e.key){case`ArrowUp`:case`ArrowLeft`:e.preventDefault(),this.select(S.am);break;case`ArrowDown`:case`ArrowRight`:e.preventDefault(),this.select(S.pm);break;case` `:case`Enter`:e.preventDefault(),this.select(this.value().isAm()?S.pm:S.am)}};select(e,t){this.enabled().isEnabled&&!this.value().isSelected(e)&&(this.value().set(e),this.eventClick().onClick(this.getEvent(t),this.getOptions(e)))}getEvent(e){return e||(typeof MouseEvent<`u`?new MouseEvent(`click`):{})}getOptions(e){return{type:`item`,value:e,detail:void 0}}},w=12,T=class extends m{props;model;constructor(e,t){super(),this.props=e,this.model=t,this.value.value=this.initValue()}value=a(S.am);isAm(){return this.value.value===S.am}isPm(){return this.value.value===S.pm}isSelected(e){return this.value.value===e}get(){return this.value.value}set=e=>{let t=s(e)?this.initValue():this.normalizeValue(e);this.value.value!==t&&(this.value.value=t,this.model?.().emit(t))};setAm(){this.set(S.am)}setPm(){this.set(S.pm)}setByHour(e){i(e)&&this.set(Number(e)>=w?S.pm:S.am)}onMounted=()=>{this.stopWatch(),this.registerWatch(ee(()=>this.props.modelValue??this.props.value,this.update))};toggle(){this.set(this.isAm()?S.pm:S.am)}update=()=>{this.value.value=this.initValue()};initValue(){return this.normalizeValue(this.props.modelValue??this.props.value)}normalizeValue(e){return u(e)&&e.trim().toLowerCase()===S.pm?S.pm:S.am}},E=class extends re{constructorItems={enabled:{item:_,parameters:()=>[this.props]},event:{item:C,parameters:()=>[()=>this.i(`enabled`),()=>this.i(`eventClick`),()=>this.i(`value`)]},eventClick:{item:se,parameters:()=>[void 0,()=>this.i(`enabled`),this.emits]},model:{item:ce,parameters:()=>[`value`,this.emits]},text:{item:b,parameters:()=>[this.props]},value:{item:T,parameters:()=>[this.props,()=>this.i(`model`)]}};get aria(){let e=this.i(`enabled`);return{...g.role(`radiogroup`),...g.orientation(this.props.orientation??`vertical`),...g.readonly(e.isReadonly),...e.aria}}get binds(){return{tabindex:this.tabindex,onKeydown:e=>this.i(`event`).onKeydown(e),...this.aria}}get tabindex(){return this.i(`enabled`).isEnabled?0:-1}getItemAria(e){return{...g.role(`radio`),...g.checked(this.i(`value`).isSelected(e))}}},D=class extends p{item;constructor(e,t,n,r=E){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderAm=()=>this.renderPeriod(S.am,this.item.i(`text`).am);renderPeriod=(e,t)=>{let n=this.item.i(`value`).isSelected(e),r=!this.item.i(`enabled`).isEnabled;return c(`button`,{key:e,type:`button`,class:[this.classes?.value.item,this.classes?.value[e],{[this.naming.getStatusClass(`selected`)]:n}],disabled:r,tabindex:-1,...this.item.getItemAria(e),"data-value":e,onClick:e=>this.item.i(`event`).onClick(e)},t)};renderPm=()=>this.renderPeriod(S.pm,this.item.i(`text`).pm);initExpose(){return{get:()=>this.item.i(`value`).get(),set:e=>this.item.i(`value`).set(e),setByHour:e=>this.item.i(`value`).setByHour(e)}}initClasses(){return{main:{},item:this.naming.getSubClass(`item`),am:this.naming.getSubClass(`am`),pm:this.naming.getSubClass(`pm`)}}initStyles(){return{}}initRender(){return c(`div`,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),[this.renderAm(),this.renderPm()])}},O={orientation:`vertical`}})))()}var A,j;function M(){return(M=e((()=>{k(),A={orientation:[`vertical`,`horizontal`],palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},j={...O,orientation:`vertical`}})))()}var N;function P(){return(P=e((()=>{f(),l(),k(),M(),N=te({name:`D1ClockPeriod`,inheritAttrs:!1,__name:`D1ClockPeriod`,props:o({modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},readonly:{type:Boolean},disabled:{type:Boolean},textAm:{type:[String,Function]},textPm:{type:[String,Function]},value:{},orientation:{},palette:{}},j),emits:[`update:value`,`update:modelValue`,`click`,`clickLite`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=d(()=>({main:{"d1-clockPeriod":!0,"d1-clockPeriod--readonly":a.readonly,"d1-clockPeriod--disabled":a.disabled,[`d1-clockPeriod--orientation--${a.orientation}`]:n(A.orientation,a.orientation),[`d1-palette d1-palette--${a.palette}`]:n(A.palette,a.palette)}})),s=d(()=>({})),c=new D(`d1.clockPeriod`,a,{emits:i,classes:o,styles:s}),l=c.render();return t(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{x(),M(),L=[{name:`disabled`,type:`boolean`},{name:`modelValue`,type:`string`,option:[`am`,`pm`]},{name:`onUpdate:modelValue`,type:`((value: ClockPeriodType) => void)`},{name:`onUpdate:value`,type:`((value: ClockPeriodType) => void)`},{name:`orientation`,type:`string`,option:[`vertical`,`horizontal`]},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`readonly`,type:`boolean`},{name:`textAm`,type:`TextValue`},{name:`textPm`,type:`TextValue`},{name:`value`,type:`string`,option:[`am`,`pm`]}],R=[],z=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ClockPeriodType`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ClockPeriodType`}]}],B={component:`ClockPeriod`,props:L,slots:R,events:z,defaults:j,wikiDesign:et}})))()}var H;function U(){return(U=e((()=>{de(),tt(),V(),H=new ue(B.component,B.props,B.defaults,B.wikiDesign,nt,h)})))()}var rt=t({ClockPeriod:()=>J,ClockPeriodTestExposeAndEvents:()=>Z,ClockPeriodTestStatesAndOrientations:()=>X,ClockPeriodVModel:()=>Y,__namedExportsOrder:()=>Q,default:()=>q}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),I(),U(),f(),k(),ie(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ClockPeriod`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1ClockPeriod:F},setup:()=>({args:e}),template:`
      <D1ClockPeriod v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-clockPeriod`);await W(t).toBeInTheDocument(),await W(t).toHaveAttribute(`role`,`radiogroup`)}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1ClockPeriod:F},setup(){return{period:a(S.am),ClockPeriodType:S}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-vmodel-value">Selected period: {{ period }}</span>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.am">Set AM</button>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.pm">Set PM</button>
          </div>
          <D1ClockPeriod v-model="period" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByTestId(`clock-period-vmodel-value`)).toHaveTextContent(`Selected period: am`),await K.click(t.getByText(`Set PM`)),await W(t.getByTestId(`clock-period-vmodel-value`)).toHaveTextContent(`Selected period: pm`),await K.click(t.getByText(`Set AM`)),await W(t.getByTestId(`clock-period-vmodel-value`)).toHaveTextContent(`Selected period: am`)}},X={name:`Тест: Ориентации, пользовательские подписи, disabled и readonly`,render:()=>({components:{D1ClockPeriod:F},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">horizontal</div>
            <D1ClockPeriod orientation="horizontal" value="pm" text-am="Morning" text-pm="Evening" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockPeriod value="am" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockPeriod value="pm" readonly />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-clockPeriod`);await W(t.length).toBe(3),await W(t[0]).toHaveClass(`d1-clockPeriod--orientation--horizontal`),await W(t[0].querySelector(`[data-value="am"]`)).toHaveTextContent(`Morning`),await W(t[0].querySelector(`[data-value="pm"]`)).toHaveTextContent(`Evening`),await W(t[1]).toHaveClass(`d1-clockPeriod--disabled`),await W(t[1]).toHaveAttribute(`aria-disabled`,`true`),await W(t[2]).toHaveClass(`d1-clockPeriod--readonly`),await W(t[2]).toHaveAttribute(`aria-readonly`,`true`)}},Z={name:`Тест: События клика, клавиатурная навигация и expose API`,render:()=>({components:{D1ClockPeriod:F},setup(){let e=a(),t=a(S.am),n=a(``);return{periodRef:e,periodValue:t,clickedValue:n,onClickLite:e=>{n.value=String(e.value)},applyEvening:()=>{e.value?.setByHour(20)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-test-val">{{ periodValue }}</span>
            <span data-testid="clock-period-test-click">{{ clickedValue }}</span>
            <button class="wiki-storybook-button" @click="applyEvening">Set Hour 20</button>
          </div>
          <D1ClockPeriod
            ref="periodRef"
            v-model="periodValue"
            orientation="horizontal"
            @click-lite="onClickLite"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await K.click(t.getByText(`Set Hour 20`)),await W(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`pm`);let n=e.querySelector(`[data-value="am"]`);n&&await K.click(n),await W(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`am`),await W(t.getByTestId(`clock-period-test-click`)).toHaveTextContent(`am`);let r=e.querySelector(`.d1-clockPeriod`);r&&(r.focus(),await K.keyboard(`{ArrowRight}`),await W(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`pm`),await K.keyboard(`{ArrowLeft}`),await W(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`am`))}},Q=[`ClockPeriod`,`ClockPeriodVModel`,`ClockPeriodTestStatesAndOrientations`,`ClockPeriodTestExposeAndEvents`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ClockPeriod },
    setup: () => ({ args }),
    template: \`
      <D1ClockPeriod v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-clockPeriod')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'radiogroup')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ClockPeriod },
    setup() {
      const period = ref<ClockPeriodType>(ClockPeriodType.am)
      return { period, ClockPeriodType }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-vmodel-value">Selected period: {{ period }}</span>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.am">Set AM</button>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.pm">Set PM</button>
          </div>
          <D1ClockPeriod v-model="period" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('clock-period-vmodel-value')).toHaveTextContent('Selected period: am')
    await userEvent.click(canvas.getByText('Set PM'))
    await expect(canvas.getByTestId('clock-period-vmodel-value')).toHaveTextContent('Selected period: pm')
    await userEvent.click(canvas.getByText('Set AM'))
    await expect(canvas.getByTestId('clock-period-vmodel-value')).toHaveTextContent('Selected period: am')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ориентации, пользовательские подписи, disabled и readonly',
  render: () => ({
    components: { D1ClockPeriod },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">horizontal</div>
            <D1ClockPeriod orientation="horizontal" value="pm" text-am="Morning" text-pm="Evening" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockPeriod value="am" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockPeriod value="pm" readonly />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockPeriod')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-clockPeriod--orientation--horizontal')
    await expect(items[0].querySelector('[data-value="am"]')).toHaveTextContent('Morning')
    await expect(items[0].querySelector('[data-value="pm"]')).toHaveTextContent('Evening')
    await expect(items[1]).toHaveClass('d1-clockPeriod--disabled')
    await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[2]).toHaveClass('d1-clockPeriod--readonly')
    await expect(items[2]).toHaveAttribute('aria-readonly', 'true')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События клика, клавиатурная навигация и expose API',
  render: () => ({
    components: { D1ClockPeriod },
    setup() {
      const periodRef = ref<{ get: () => ClockPeriodType | undefined, set: (value?: ClockPeriodType) => void, setByHour: (hour?: number) => void }>()
      const periodValue = ref<ClockPeriodType>(ClockPeriodType.am)
      const clickedValue = ref('')
      const onClickLite = (value: EventClickValue) => {
        clickedValue.value = String(value.value)
      }
      const applyEvening = () => {
        periodRef.value?.setByHour(20)
      }
      return { periodRef, periodValue, clickedValue, onClickLite, applyEvening }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-test-val">{{ periodValue }}</span>
            <span data-testid="clock-period-test-click">{{ clickedValue }}</span>
            <button class="wiki-storybook-button" @click="applyEvening">Set Hour 20</button>
          </div>
          <D1ClockPeriod
            ref="periodRef"
            v-model="periodValue"
            orientation="horizontal"
            @click-lite="onClickLite"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('Set Hour 20'))
    await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('pm')
    const amButton = canvasElement.querySelector('[data-value="am"]') as HTMLElement | null
    if (amButton) {
      await userEvent.click(amButton)
    }
    await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('am')
    await expect(canvas.getByTestId('clock-period-test-click')).toHaveTextContent('am')
    const groupElement = canvasElement.querySelector('.d1-clockPeriod') as HTMLElement | null
    if (groupElement) {
      groupElement.focus()
      await userEvent.keyboard('{ArrowRight}')
      await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('pm')
      await userEvent.keyboard('{ArrowLeft}')
      await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('am')
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{H as a,$ as i,Y as n,U as o,rt as r,J as t};