import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Pt as i,Rn as a,Rt as o,Tn as s,an as c,bn as l,f as u,gn as d,mn as f,s as ee,vn as p,vr as m,y as h,yr as g}from"./iframe-DVSrIVEG.js";import{t as te}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as _,t as v}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as ne,t as re}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{d as y,f as ie,n as ae,o as oe,s as se,t as b}from"./wiki-DjMatuzr.js";import{n as x,t as S}from"./D1Button-DbGFmBiT.js";import{n as C,t as w}from"./Button-D1hyZswr.js";import{r as T,t as E}from"./AreaInclude-UtPuWiAk-B9XOYdom.js";import{n as ce,t as le}from"./D1Skeleton-F1XB6x8C.js";var D,O,k;function A(){return(A=e((()=>{u(),T(),v(),ne(),f(),D=class extends h{constructorItems={area:{item:E,parameters:()=>[this.props]},event:{item:re,parameters:()=>[void 0,void 0,this.emits]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`area`)}get aria(){return{..._.role(this.props.role??`group`),..._.label(this.props.ariaLabel)}}isList(){return!!(o(this.props.list)||c(this.slots?.default))}},O=class extends ee{item;constructor(e,t,n,r=D){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initStyles(){return{}}initRender(){return l(`div`,r(this.getAttrs(),this.item.aria,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.renderList())}renderList=()=>{let e=[];if(this.item.isList()){let t=this.props.list,n=t?.length??0;if(n>0&&this.components){let a=i(this.props.buttonAttrs??{});for(let o=0;o<n;o++){let n=t[o];this.components.renderAdd(e,`button`,r(i({isSkeleton:this.props.isSkeleton,class:this.classes?.value.item,onClick:this.item.i(`event`).onClick}),a,i(n??{})),void 0,`list-${o}`)}}this.initSlot(`default`,e)}return e}},k={area:`button-group`,role:`group`,orientation:`horizontal`}})))()}var j,M;function N(){return(N=e((()=>{A(),j={orientation:[`horizontal`,`vertical`]},M={...k,orientation:`horizontal`}})))()}var P;function F(){return(F=e((()=>{f(),u(),A(),C(),N(),P=p({name:`D1ButtonGroup`,inheritAttrs:!1,__name:`D1ButtonGroup`,props:s({area:{},ariaLabel:{},role:{},isSkeleton:{type:Boolean},list:{},buttonAttrs:{},orientation:{},wrap:{type:Boolean}},M),emits:[`click`,`clickLite`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=d(()=>({main:{"d1-buttonGroup":!0,[`d1-buttonGroup--orientation--${a.orientation}`]:n(j.orientation,a.orientation),"d1-buttonGroup--wrap":a.wrap}})),s=d(()=>({})),c=new O(`d1.buttonGroup`,a,{emits:i,classes:o,styles:s,components:{button:w}}),l=c.render();return t(c.expose()),l}})})))()}var I;function L(){return(L=e((()=>{F(),I=P})))()}var R,z,B,V;function H(){return(H=e((()=>{b(),N(),R=[{name:`area`,type:`string`},{name:`ariaLabel`,type:`string`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`isSkeleton`,type:`boolean`},{name:`list`,type:`readonly ConstrBind<ButtonProps>[]`},{name:`orientation`,type:`string`,option:[`horizontal`,`vertical`]},{name:`role`,type:`string`},{name:`wrap`,type:`boolean`}],z=[{name:`default`,description:`Default slot for custom button elements / Слот по умолчанию для пользовательских кнопок`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],B=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],V={component:`ButtonGroup`,props:R,slots:z,events:B,defaults:M,wikiDesign:ae}})))()}var U;function W(){return(W=e((()=>{ie(),oe(),H(),U=new y(V.component,V.props,V.defaults,V.wikiDesign,se,te)})))()}var ue=t({ButtonGroup:()=>J,ButtonGroupSkeleton:()=>X,ButtonGroupSlots:()=>Y,ButtonGroupTestEventsAndDisabled:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),L(),W(),x(),ce(),f(),g(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ButtonGroup`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},J={render:e=>({components:{D1ButtonGroup:I},setup:()=>({args:e}),template:`
      <D1ButtonGroup v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-buttonGroup`);await G(t).toBeInTheDocument(),await G(t).toHaveAttribute(`role`,`group`)}},Y={name:`Использование слотов`,render:()=>({components:{D1ButtonGroup:I,D1Button:S},template:`
        
        <D1ButtonGroup data-testid="bg-slots" aria-label="Custom slot actions">
          <template #default>
            <D1Button label="Save" />
            <D1Button label="Cancel" />
          </template>
        </D1ButtonGroup>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bg-slots"]`);await G(t).toHaveAttribute(`role`,`group`),await G(t).toHaveAttribute(`aria-label`,`Custom slot actions`),await G(t?.querySelectorAll(`button`).length).toBe(2)}},X={name:`Скелетон`,render:()=>({components:{D1ButtonGroup:I,D1Skeleton:le},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bg-skeleton"]`);await G(t?.querySelectorAll(`button`).length).toBe(2)}},Z={name:`Тест: События клика (числовой ноль) и блокировка disabled`,render:()=>({components:{D1ButtonGroup:I},setup(){let e=a(`none`);return{lastValue:e,onGroupClickLite:t=>{e.value=t?.value}}},template:`
        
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,ue as i,X as n,U as o,Y as r,W as s,J as t};