import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as h,O,Pr as p,V,Vn as l,Yn as s,at as c,b,bi as u,dr as d,fr as f,i,mt as m,or as ee,rr as te,yi as ne}from"./iframe-DcaNqZNv.js";import{n as re}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as ie,r as ae}from"./AreaInclude-BNP5c6tu-BUHzQHwg.js";import{n,t as oe}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as g,t as _}from"./EventClickInclude-CZDKsV-9-6zwTODOM.js";import{n as v,t as se}from"./D1Button-DwD8HDrB.js";import{d as ce,f as le,l as ue,n as y,o,t as x}from"./wiki-_4Is9OVk.js";import{n as S,t as C}from"./Button-vVoLmbHD.js";import{n as w,t as T}from"./D1Skeleton-D8JGZ40E.js";var E,D,r;function k(){return(k=W((()=>{b(),ie(),oe(),g(),l(),E=class extends i{constructorItems={area:{item:ae,parameters:()=>[this.props]},event:{item:_,parameters:()=>[void 0,void 0,this.emits]}};constructor(e,t,h,O,p,V,l){super(e,t,h,O,p,V,l),this.i(`area`)}get aria(){return{...n.role(this.props.role??`group`),...n.label(this.props.ariaLabel)}}isList(){return!!(h(this.props.list)||m(this.slots?.default))}},D=class extends O{item;constructor(e,t,h,O=E){super(e,t,h),this.item=this.createLogic(O)}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initRender(){return ee(`div`,f(this.getAttrs(),this.item.aria,this.getRootBindings()),this.renderList())}renderList=()=>{let e=[];if(this.item.isList()){let t=this.props.list,h=t?.length??0;if(h>0&&this.components){let O=c(this.props.buttonAttrs??{});for(let p=0;p<h;p++){let h=t[p];this.components.renderAdd(e,`button`,f(c({isSkeleton:this.props.isSkeleton,class:this.classes?.value.item,..._.getForwardBinds(this.item.i(`event`))}),O,c(h??{})),void 0,`list-${p}`)}}this.initSlot(`default`,e)}return e}},r={area:`button-group`,role:`group`,orientation:`horizontal`}})))()}var A,j;function M(){return(M=W((()=>{k(),A={orientation:[`horizontal`,`vertical`]},j={...r,orientation:`horizontal`}})))()}var N;function P(){return(P=W((()=>{l(),b(),k(),S(),M(),N=te({name:`D1ButtonGroup`,inheritAttrs:!1,__name:`D1ButtonGroup`,props:d({area:{},ariaLabel:{},role:{},isSkeleton:{type:Boolean},list:{},buttonAttrs:{},orientation:{},wrap:{type:Boolean}},j),emits:[`click`,`clickLite`,`clickTo`],setup(e,{expose:t,emit:h}){let O=e,p=s(()=>({main:{"d1-buttonGroup":!0,[`d1-buttonGroup--orientation--${O.orientation}`]:V(A.orientation,O.orientation),"d1-buttonGroup--wrap":O.wrap}})),l=s(()=>({})),c=new D(`d1.buttonGroup`,O,{emits:h,classes:p,styles:l,components:{button:C}}),b=c.render();return t(c.expose()),b}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function a(){return(a=W((()=>{x(),M(),L=[{name:`area`,type:`string`},{name:`ariaLabel`,type:`string`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`isSkeleton`,type:`boolean`},{name:`list`,type:`readonly ConstrBind<ButtonProps>[]`},{name:`orientation`,type:`string`,option:[`horizontal`,`vertical`]},{name:`role`,type:`string`},{name:`wrap`,type:`boolean`}],R=[{name:`default`,description:`Default slot for custom button elements / Слот по умолчанию для пользовательских кнопок`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],z=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],B={component:`ButtonGroup`,props:L,slots:R,events:z,defaults:j,wikiDesign:y}})))()}var H;function U(){return(U=W((()=>{le(),o(),a(),H=new ce(B.component,B.props,B.defaults,B.wikiDesign,ue,re)})))()}var t=e({ButtonGroup:()=>J,ButtonGroupSkeleton:()=>X,ButtonGroupSlots:()=>Y,ButtonGroupTestEventsAndDisabled:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{ne(),I(),U(),v(),w(),l(),u(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ButtonGroup`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1ButtonGroup:F},setup:()=>({args:e}),template:`
      <D1ButtonGroup v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-buttonGroup`);await G(t).toBeInTheDocument(),await G(t).toHaveAttribute(`role`,`group`)}},Y={name:`Использование слотов`,render:()=>({components:{D1ButtonGroup:F,D1Button:se},template:`
        
        <D1ButtonGroup data-testid="bg-slots" aria-label="Custom slot actions">
          <template #default>
            <D1Button label="Save" />
            <D1Button label="Cancel" />
          </template>
        </D1ButtonGroup>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bg-slots"]`);await G(t).toHaveAttribute(`role`,`group`),await G(t).toHaveAttribute(`aria-label`,`Custom slot actions`),await G(t?.querySelectorAll(`button`).length).toBe(2)}},X={name:`Скелетон`,render:()=>({components:{D1ButtonGroup:F,D1Skeleton:T},template:`
        
        <D1Skeleton :active="true">
          <D1ButtonGroup
            data-testid="bg-skeleton"
            isSkeleton
            :list="[
              { label: 'First action' },
              { label: 'Second action' }
            ]"
          />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bg-skeleton"]`);await G(t?.querySelectorAll(`button`).length).toBe(2)}},Z={name:`Тест: События клика (числовой ноль) и блокировка disabled`,render:()=>({components:{D1ButtonGroup:F},setup(){let e=p(`none`);return{lastValue:e,onGroupClickLite:t=>{e.value=t?.value}}},template:`
        
        <div>
          <D1ButtonGroup
            data-testid="bg-events"
            orientation="vertical"
            wrap
            :button-attrs="{ inverse: true }"
            :list="[
              { label: 'Zero Action', value: 0 },
              { label: 'Disabled Action', value: 'blocked', disabled: true }
            ]"
            @click-lite="onGroupClickLite"
          />
          <output data-testid="bg-last-value">{{ String(lastValue) }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="bg-events"] button`);await G(t.length).toBe(2),t[0]&&await K.click(t[0]),await G(e.querySelector(`[data-testid="bg-last-value"]`)).toHaveTextContent(`0`),t[1]&&await G(t[1]).toBeDisabled()}},Q=[`ButtonGroup`,`ButtonGroupSlots`,`ButtonGroupSkeleton`,`ButtonGroupTestEventsAndDisabled`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ButtonGroup },
    setup: () => ({ args }),
    template: \`
      <D1ButtonGroup v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('.d1-buttonGroup')
    await expect(group).toBeInTheDocument()
    await expect(group).toHaveAttribute('role', 'group')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1ButtonGroup, D1Button },
    template: \`
        
        <D1ButtonGroup data-testid="bg-slots" aria-label="Custom slot actions">
          <template #default>
            <D1Button label="Save" />
            <D1Button label="Cancel" />
          </template>
        </D1ButtonGroup>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('[data-testid="bg-slots"]')
    await expect(group).toHaveAttribute('role', 'group')
    await expect(group).toHaveAttribute('aria-label', 'Custom slot actions')
    await expect(group?.querySelectorAll('button').length).toBe(2)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1ButtonGroup, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1ButtonGroup
            data-testid="bg-skeleton"
            isSkeleton
            :list="[
              { label: 'First action' },
              { label: 'Second action' }
            ]"
          />
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('[data-testid="bg-skeleton"]')
    await expect(group?.querySelectorAll('button').length).toBe(2)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События клика (числовой ноль) и блокировка disabled',
  render: () => ({
    components: { D1ButtonGroup },
    setup() {
      const lastValue = ref<unknown>('none')
      return {
        lastValue,
        onGroupClickLite: (payload: { value?: unknown }) => {
          lastValue.value = payload?.value
        }
      }
    },
    template: \`
        
        <div>
          <D1ButtonGroup
            data-testid="bg-events"
            orientation="vertical"
            wrap
            :button-attrs="{ inverse: true }"
            :list="[
              { label: 'Zero Action', value: 0 },
              { label: 'Disabled Action', value: 'blocked', disabled: true }
            ]"
            @click-lite="onGroupClickLite"
          />
          <output data-testid="bg-last-value">{{ String(lastValue) }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('[data-testid="bg-events"] button')
    await expect(buttons.length).toBe(2)
    if (buttons[0]) {
      await userEvent.click(buttons[0])
    }
    await expect(canvasElement.querySelector('[data-testid="bg-last-value"]')).toHaveTextContent('0')

    if (buttons[1]) {
      await expect(buttons[1]).toBeDisabled()
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,X as n,H as o,Y as r,U as s,J as t};