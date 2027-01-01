import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as v,Gt as r,I,Mt as a,Nn as y,O,Pr as ee,Tr as c,Vn as l,Yn as u,b as te,dr as g,fr as _,ln as p,or as m,rr as h,vi as ne,w as re,yi as ie,zt as ae}from"./iframe-iCmjGDZ9.js";import{t as oe}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as se,t as ce}from"./SkeletonInclude-Dwxu1AHn-D-M0vedI.js";import{d,f,n,o,s as le,t as ue}from"./wiki-DYkaeY2K.js";import{n as b,t as x}from"./FormattedIntlAbstract-CbGUayII-BdWg7Pm4.js";import{n as S,t as C}from"./D1Skeleton-Th4b0LdO.js";var w,T,E,D,s,k;function A(){return(A=W((()=>{l(),te(),ae(),b(),se(),w=1e3,T=6e4,E=class extends re{props;getDate;tick=ee(0);timer;constructor(e,t){super(),this.props=e,this.getDate=t}onMounted=()=>{this.stopWatch(),this.registerWatch(c(()=>[this.props.relative,this.props.value],()=>this.start())),this.start()};onUnmounted=()=>{this.timer?.clear(),this.stopWatch()};getDelay(e){return Math.abs(Date.now()-e.getTime())<T?w:T}start(){this.timer?.clear(),this.timer=void 0;let e=this.getDate();this.props.relative&&e&&(this.timer=new a(this.onTick,this.getDelay(e)))}onTick=()=>{this.tick.value++,this.start()}},D=class extends x{constructorItems={clock:{item:E,parameters:()=>[this.props,()=>this.getDate()]},skeleton:ce.getConstrItem(this.props,this.naming,[`classText`])};get classes(){return{...this.callInstance(`skeleton`,e=>e.classes,{})}}get datetime(){let e=this.getDate();if(!e)return;let t=!this.isMounted.value&&this.isMoment(),v=e=>String(e).padStart(2,`0`),r=String(t?e.getUTCFullYear():e.getFullYear()).padStart(4,`0`),I=v((t?e.getUTCMonth():e.getMonth())+1),a=v(t?e.getUTCDate():e.getDate()),y=`${v(t?e.getUTCHours():e.getHours())}:${v(t?e.getUTCMinutes():e.getMinutes())}`,O=v(t?e.getUTCSeconds():e.getSeconds());switch(this.props.type){case`full`:case`datetime`:return this.isMounted.value||t?e.toISOString():`${r}-${I}-${a}T${y}:${O}`;case`year`:return r;case`month`:case`year-month`:return`${r}-${I}`;case`day-month`:return`${I}-${a}`;case`time`:return`${y}:${O}`;case`hour-minute`:return y;default:return`${r}-${I}-${a}`}}get item(){let e=this.props.value;if(this.props.formatting===!1)return p(e)?``:e.toString();let t=this.getDate();if(!t)return this.props.valueInvalid??``;if(!this.isMounted.value)return this.datetime??``;let{type:v=`date`,format:r,hour24:I,relativeLimit:a}=this.props,y=this.getIntl();return this.props.relative?(this.i(`clock`).tick.value,a===void 0?y.relative(t):y.relativeLimit(t,a,void 0,void 0,r,v,I)):y.date(t,v,r,I)}isMoment(){let e=this.props.value;return!v(e)||/(?:Z|[-+]\d{2}:?\d{2})$/i.test(e.trim())||r(I.getTimezoneFormat(!0))}getDate(){let e=this.props.value;if(p(e))return;let t=y(e);return Number.isNaN(t.getTime())?void 0:t}},s=class extends O{item;constructor(e,t,v,r=D){super(e,t,v),this.item=this.createLogic(r)}initClasses(){return{main:this.item.classes}}initRender(){return m(`time`,_(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value,datetime:this.item.datetime}),this.item.item)}},k={type:`date`,formatting:!0,valueInvalid:`--`}})))()}var j;function M(){return(M=W((()=>{A(),j={...k}})))()}var N;function P(){return(P=W((()=>{l(),A(),M(),N=h({name:`D1FormattedDate`,inheritAttrs:!1,__name:`D1FormattedDate`,props:g({isSkeleton:{type:Boolean},value:{},type:{},format:{},hour24:{type:Boolean},relative:{type:Boolean},relativeLimit:{},formatting:{type:Boolean},language:{},valueInvalid:{}},j),setup(e,{expose:t,emit:v}){let r=u(()=>({main:{"d1-formattedDate":!0}})),I=u(()=>({})),a=new s(`d1.formattedDate`,e,{emits:v,classes:r,styles:I}),y=a.render();return t(a.expose()),y}})})))()}var F;function i(){return(i=W((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=W((()=>{ue(),M(),L=[{name:`format`,type:`string`,option:[`numeric`,`2-digit`,`long`,`short`,`narrow`]},{name:`formatting`,type:`boolean`},{name:`hour24`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`language`,type:`string`},{name:`relative`,type:`boolean`},{name:`relativeLimit`,type:`number`},{name:`type`,type:`string`,option:[`full`,`datetime`,`date`,`year-month`,`year`,`month`,`day`,`day-month`,`time`,`hour-minute`,`hour`,`minute`,`second`]},{name:`value`,type:`NumberOrStringOrDate`},{name:`valueInvalid`,type:`string`}],R=[],z=[],B={component:`FormattedDate`,props:L,slots:R,events:z,defaults:j,wikiDesign:n}})))()}var H;function U(){return(U=W((()=>{f(),o(),V(),H=new d(B.component,B.props,B.defaults,B.wikiDesign,le,oe)})))()}var t=e({FormattedDate:()=>J,FormattedDateRelative:()=>Y,FormattedDateTestCases:()=>X,FormattedDateTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{ne(),i(),U(),S(),ie(),{expect:G,within:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/FormattedDate`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1FormattedDate:F},setup:()=>({args:e}),template:`
      <D1FormattedDate v-bind="args" value="2026-01-05" language="en-US"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-formattedDate`);await G(t?.tagName).toBe(`TIME`),await G(t).toHaveAttribute(`datetime`,`2026-01-05`)}},Y={name:`Относительное время`,render:()=>({components:{D1FormattedDate:F},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate :value="Date.now() - 172800000" language="en-US" relative data-testid="relative"/>
  <D1FormattedDate value="2020-03-01" language="en-US" relative :relative-limit="7" data-testid="limit"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`relative`)).toHaveTextContent(`2 days ago`),await G(t.getByTestId(`limit`)).toHaveTextContent(`Mar 01, 2020`)}},X={name:`Тест: Типы, форматы и неверные значения`,render:()=>({components:{D1FormattedDate:F},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate value="2026-01-05" language="en-US" format="long" data-testid="long"/>
  <D1FormattedDate value="2026-01-05T15:07:00" language="en-US" type="hour-minute" :hour24="true" data-testid="time"/>
  <D1FormattedDate value="2026-01-05" language="en-US" type="year-month" data-testid="month"/>
  <D1FormattedDate value="2026-01-05" :formatting="false" data-testid="raw"/>
  <D1FormattedDate value="" data-testid="empty"/>
  <D1FormattedDate value="abc" value-invalid="no date" data-testid="wrong"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`long`)).toHaveTextContent(`January 05, 2026`),await G(t.getByTestId(`time`)).toHaveTextContent(`15:07`),await G(t.getByTestId(`month`)).toHaveAttribute(`datetime`,`2026-01`),await G(t.getByTestId(`raw`)).toHaveTextContent(`2026-01-05`),await G(t.getByTestId(`empty`)).toHaveTextContent(`--`),await G(t.getByTestId(`wrong`)).toHaveTextContent(`no date`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1FormattedDate:F,D1Skeleton:C},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FormattedDate value="2026-01-05" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FormattedDate value="2026-01-05" language="en-US"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await G(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`FormattedDate`,`FormattedDateRelative`,`FormattedDateTestCases`,`FormattedDateTestSkeleton`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedDate },
    setup: () => ({ args }),
    template: \`
      <D1FormattedDate v-bind="args" value="2026-01-05" language="en-US"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-formattedDate')
    await expect(component?.tagName).toBe('TIME')
    await expect(component).toHaveAttribute('datetime', '2026-01-05')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Относительное время',
  render: () => ({
    components: { D1FormattedDate },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate :value="Date.now() - 172800000" language="en-US" relative data-testid="relative"/>
  <D1FormattedDate value="2020-03-01" language="en-US" relative :relative-limit="7" data-testid="limit"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('relative')).toHaveTextContent('2 days ago')
    await expect(canvas.getByTestId('limit')).toHaveTextContent('Mar 01, 2020')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Типы, форматы и неверные значения',
  render: () => ({
    components: { D1FormattedDate },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate value="2026-01-05" language="en-US" format="long" data-testid="long"/>
  <D1FormattedDate value="2026-01-05T15:07:00" language="en-US" type="hour-minute" :hour24="true" data-testid="time"/>
  <D1FormattedDate value="2026-01-05" language="en-US" type="year-month" data-testid="month"/>
  <D1FormattedDate value="2026-01-05" :formatting="false" data-testid="raw"/>
  <D1FormattedDate value="" data-testid="empty"/>
  <D1FormattedDate value="abc" value-invalid="no date" data-testid="wrong"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('long')).toHaveTextContent('January 05, 2026')
    await expect(canvas.getByTestId('time')).toHaveTextContent('15:07')
    await expect(canvas.getByTestId('month')).toHaveAttribute('datetime', '2026-01')
    await expect(canvas.getByTestId('raw')).toHaveTextContent('2026-01-05')
    await expect(canvas.getByTestId('empty')).toHaveTextContent('--')
    await expect(canvas.getByTestId('wrong')).toHaveTextContent('no date')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1FormattedDate, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FormattedDate value="2026-01-05" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FormattedDate value="2026-01-05" language="en-US"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{H as a,$ as i,J as n,U as o,Y as r,t};