import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as n,E as r,En as i,Rn as a,S as o,Tn as s,Vt as c,bn as l,f as ee,ft as te,gn as u,jt as ne,m as re,mn as d,s as ie,vn as ae,vr as f,y as p,yr as oe}from"./iframe-DVSrIVEG.js";import{t as m}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as h,t as g}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as se,t as ce}from"./getClassTagAStatic-Cg4aKyNE-mI4rJLRR.js";import{n as _,t as v}from"./LabelInclude-BRtY_5wC-CwoejsAw.js";import{n as le,t as ue}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as de,f as et,n as tt,o as y,s as b,t as nt}from"./wiki-DjMatuzr.js";import{n as rt,t as it}from"./Icon-CXIToPBF.js";import{a as at,o as ot}from"./D1Tooltip-dSZ2P2vb.js";import{n as st,t as ct}from"./Tooltip-CZhXeWKp.js";var x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{d(),ee(),g(),_(),le(),at(),se(),x=1024,S=class extends re{props;href;to;tooltip;unmounted=!1;constructor(e,t,n,r){super(),this.props=e,this.href=t,this.to=n,this.tooltip=r}copy=a(!1);isCopy(){return!!this.copy.value}onClick=e=>{if(e.preventDefault(),!this.unmounted){if(this.props.isCopy){let e=this.href().getLink();e&&c(e).then(()=>{this.unmounted||this.toCopy()}).catch(()=>{})}else this.to().go()}};onKeydown=e=>{this.props.isCopy&&!e.isComposing&&(e.key===`Enter`||e.key===` `)&&this.onClick(e)};onMounted=()=>{this.unmounted=!1};onUnmounted=()=>{this.unmounted=!0,this.stopTimeout()};toCopy(){this.copy.value=!0,this.tooltip()?.open(),this.startTimeout(()=>{this.unmounted||(this.copy.value=!1,this.tooltip()?.close())},this.props.delayHide??x)}},C=class{props;static is(e){return!!e?.name}constructor(e){this.props=e}get href(){if(this.props.name)return`#${this.props.name}`}is(){return!!this.href}get(){return this.href}getLink(){let e=this.href;return e?n()?`${location.origin}${location.pathname}${e}`:e:``}},w=class{props;event;static is(e){return!e?.hide&&!!(e?.isCopy?e.iconTag:e?.iconLink)}constructor(e,t){this.props=e,this.event=t}get binds(){let e=this.props.isCopy?te(this.props.iconContentCopy)?this.props.iconContentCopy:this.props.iconContentCopy?.icon:void 0;return o(this.icon??void 0,{iconActive:e,active:this.props.isCopy?this.event().isCopy():!1},`icon`)}get icon(){if(!this.props.hide)return this.props.isCopy?this.props.iconTag:this.props.iconLink}is(){return!!this.icon}},T=class{props;element;href;constructor(e,t,n){this.props=e,this.element=t,this.href=n}go(){if(this.element.value&&n()){ne(this.element.value,{behavior:this.props.behavior,block:this.props.block,inline:this.props.inline},r(this.props.shift));let e=this.href().get();e&&history.replaceState({},``,e)}}},E=class extends p{frameId;constructorItems={event:{item:S,parameters:()=>[this.props,()=>this.i(`href`),()=>this.i(`to`),()=>this.callInstance(`tooltip`,e=>e)]},href:{item:C,canCreate:()=>C.is(this.props),parameters:()=>[this.props]},icon:{item:w,canCreate:()=>w.is(this.props),parameters:()=>[this.props,()=>this.i(`event`)]},label:{item:v,canCreate:()=>v.is(this.props,this.slots),parameters:()=>[this.props,this.naming,void 0,this.slots]},text:{item:ue,parameters:()=>[this.props]},to:{item:T,parameters:()=>[this.props,this.element,()=>this.i(`href`)]},tooltip:{item:ot,canCreate:()=>!!(this.props.isCopy&&this.components?.is(`tooltip`)),parameters:()=>[this.props,this.naming,this.components,this.slots,()=>({description:this.i(`text`).copiedClipboard,interactive:!1})]}};get aria(){return this.props.isCopy?h.role(`button`):h.current(`page`)}get binds(){let e={ref:this.element,key:`main`,name:this.props.name,onClick:this.onClick,tabindex:0,...this.aria};return this.props.isCopy?{...e,onKeydown:this.onKeydown}:{...e,href:this.callInstance(`href`,e=>e.get())}}get bindsHide(){return{ref:this.element,key:`main-hide`,name:this.props.name,...h.hidden()}}isHide(){return!!(this.props.hide||!this.props.isCopy&&!this.callInstanceBoolean(`label`,e=>e.is))}isHref(){return C.is(this.props)}go=()=>{this.i(`to`).go()};goIsFocus=()=>{this.frameId=void 0,location.hash&&location.hash===this.callInstance(`href`,e=>e.get())&&this.i(`to`).go()};onClick=e=>{this.i(`event`).onClick(e)};onKeydown=e=>{this.i(`event`).onKeydown(e)};onMounted=()=>{location.hash&&location.hash===this.callInstance(`href`,e=>e.get())&&(this.frameId=requestAnimationFrame(this.goIsFocus))};onUnmounted=()=>{this.frameId!==void 0&&typeof cancelAnimationFrame<`u`&&(cancelAnimationFrame(this.frameId),this.frameId=void 0)}},D={shift:64,delayHide:2048},O=class extends ie{item;constructor(e,t,n,r=E){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderChildren=()=>this.props.hide?[]:[...this.item.callInstanceArray(`icon`,e=>e.is()?this.components?.render(`icon`,e.binds)??[]:[]),...this.item.callInstanceArray(`label`,e=>e.render())];renderItem=e=>{let t=[this.classes?.value.main,ce(this.naming.getDesign())];return e&&t.push(e.class),[l(`a`,i(this.getAttrs(),this.item.binds,{class:t,style:this.styles?.value}),this.renderChildren())]};renderItemHide=()=>[l(`a`,i(this.getAttrs(),this.item.bindsHide))];renderTooltip=()=>this.item.callInstance(`tooltip`,e=>{let t=e.render({control:e=>this.renderItem(e)});return t.length>0?t:this.renderItem()},()=>this.renderItem());initClasses(){return{main:{},label:this.naming.getSubClass(`label`)}}initExpose(){return{go:this.item.go}}initRender(){if(this.item.isHref())return this.item.isHide()?this.renderItemHide():this.props.isCopy?this.renderTooltip():this.renderItem()}initStyles(){return{}}}})))()}var A;function j(){return(j=e((()=>{k(),A={...D,iconLink:`link`,iconTag:`tag`,iconContentCopy:`content_copy`}})))()}var M;function N(){return(N=e((()=>{d(),k(),rt(),st(),j(),M=ae({name:`D1Anchor`,inheritAttrs:!1,__name:`D1Anchor`,props:s({label:{},labelId:{},tooltipLabel:{},tooltipDescription:{},tooltipAttrs:{},textCopiedClipboard:{type:[String,Function]},shift:{},behavior:{},block:{},inline:{},hide:{type:Boolean},name:{},isCopy:{type:Boolean},iconLink:{},iconTag:{},iconContentCopy:{},delayHide:{}},A),setup(e,{expose:t,emit:n}){let r=n,i=e,a=u(()=>({main:{"d1-anchor":!0}})),o=u(()=>({})),s=new O(`d1.anchor`,i,{emits:r,classes:a,styles:o,components:{icon:it,tooltip:ct}}),c=s.render();return t(s.expose()),c}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{nt(),j(),I=[{name:`behavior`,type:`string`,option:[`auto`,`instant`,`smooth`]},{name:`block`,type:`string`,option:[`center`,`end`,`nearest`,`start`]},{name:`delayHide`,type:`number`},{name:`hide`,type:`boolean`},{name:`iconContentCopy`,type:`IconValue<IconProps>`},{name:`iconLink`,type:`IconValue<IconProps>`},{name:`iconTag`,type:`IconValue<IconProps>`},{name:`inline`,type:`string`,option:[`center`,`end`,`nearest`,`start`]},{name:`isCopy`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`name`,type:`string`},{name:`shift`,type:`NumberOrString`},{name:`textCopiedClipboard`,type:`TextValue`},{name:`tooltipAttrs`,type:`ConstrBind<TooltipProps>`},{name:`tooltipDescription`,type:`string`},{name:`tooltipLabel`,type:`string`}],L=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`tooltip`,description:`Slot for the tooltip body content / Слот для основного содержимого тултипа`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],R=[],z={component:`Anchor`,props:I,slots:L,events:R,defaults:A,wikiDesign:tt}})))()}var V;function H(){return(H=e((()=>{et(),y(),B(),V=new de(z.component,z.props,z.defaults,z.wikiDesign,b,m)})))()}var lt=t({Anchor:()=>q,AnchorBasic:()=>J,AnchorCopy:()=>Y,AnchorHideAndExpose:()=>X,AnchorTestPropsAndAria:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),F(),H(),d(),oe(),{expect:U,within:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Anchor`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1Anchor:P},setup:()=>({args:e}),template:`
      <D1Anchor v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`a`);await U(t).toBeInTheDocument()}},J={name:`Базовая навигация и слоты`,render:()=>({components:{D1Anchor:P},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Anchor
            name="wiki-basic"
            label="Basic Anchor"
            :shift="64"
            behavior="smooth"
          />
          <D1Anchor
            name="wiki-object-icon"
            label="Object Icon Anchor"
            :icon-link="{ icon: 'link', turn: true }"
          />
          <D1Anchor name="wiki-slot">
            Default Slot Anchor
          </D1Anchor>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-anchor`);await U(t.length).toBe(3),await U(t[0]).toHaveAttribute(`href`,`#wiki-basic`),await U(t[0]).toHaveAttribute(`aria-current`,`page`),await U(t[2]).toHaveTextContent(`Default Slot Anchor`)}},Y={name:`Режим копирования в буфер обмена`,render:()=>({components:{D1Anchor:P},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Anchor
            name="wiki-copy"
            label="Copy Permalink"
            is-copy
            :delay-hide="600"
            text-copied-clipboard="Copied!"
          />
          <D1Anchor
            name="wiki-copy-slot"
            label="Custom Tooltip Slot"
            is-copy
            tooltip-label="Saved"
          >
            <template #tooltip>
              <span>Permalink ready</span>
            </template>
          </D1Anchor>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-anchor`);await U(t.length).toBe(2),await U(t[0]).toHaveAttribute(`role`,`button`),await U(t[0]).not.toHaveAttribute(`href`),await U(t[0]).toHaveAttribute(`tabindex`,`0`)}},X={name:`Скрытый якорь и программный вызов go()`,render:()=>({components:{D1Anchor:P},setup(){let e=a(null),t=a(!1);return{targetAnchor:e,navigated:t,onGo:()=>{e.value?.go(),t.value=!0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onGo">
              Go to Hidden Anchor
            </button>
            <span data-testid="anchor-go-status">navigated:{{ navigated }}</span>
          </div>
          <D1Anchor
            ref="targetAnchor"
            name="wiki-hidden-target"
            hide
            :shift="32"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=e.querySelector(`a[name="wiki-hidden-target"]`);await U(n).toBeInTheDocument(),await U(n).toHaveAttribute(`aria-hidden`,`true`);let r=t.getByRole(`button`,{name:`Go to Hidden Anchor`});await G.click(r),await U(t.getByTestId(`anchor-go-status`)).toHaveTextContent(`navigated:true`)}},Z={name:`Тест: Свойства, числовой 0, отсутствие name, параметры скролла и ARIA`,render:()=>({components:{D1Anchor:P},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="anchor-zero">
            <D1Anchor
              name="test-zero"
              :label="0"
              label-id="test-anchor-zero-id"
              shift="16"
              behavior="auto"
              block="center"
              inline="nearest"
            />
          </div>
          <div data-testid="anchor-copy-icon-only">
            <D1Anchor
              name="test-copy-only"
              is-copy
              icon-tag="tag"
              icon-content-copy="content_copy"
              :delay-hide="400"
              text-copied-clipboard="Copied link"
              tooltip-label="Link"
              tooltip-description="Copied to clipboard"
              :tooltip-attrs="{ arrowShow: true }"
            />
          </div>
          <div data-testid="anchor-implicit-hide">
            <D1Anchor name="test-implicit-hide"/>
          </div>
          <div data-testid="anchor-no-name">
            <D1Anchor label="Should not render"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="anchor-zero"] a`);await U(t).toHaveAttribute(`href`,`#test-zero`),await U(t).toHaveAttribute(`aria-current`,`page`),await U(t).toHaveTextContent(`0`),await U(e.querySelector(`#test-anchor-zero-id`)).toBeInTheDocument();let n=e.querySelector(`[data-testid="anchor-copy-icon-only"] a`);await U(n).toHaveAttribute(`role`,`button`),await U(n).not.toHaveAttribute(`href`);let r=e.querySelector(`[data-testid="anchor-implicit-hide"] a`);await U(r).toHaveAttribute(`aria-hidden`,`true`),await U(r).toHaveAttribute(`name`,`test-implicit-hide`);let i=e.querySelector(`[data-testid="anchor-no-name"] a`);await U(i).toBeNull()}},Q=[`Anchor`,`AnchorBasic`,`AnchorCopy`,`AnchorHideAndExpose`,`AnchorTestPropsAndAria`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Anchor },
    setup: () => ({ args }),
    template: \`
      <D1Anchor v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const anchor = canvasElement.querySelector('a')
    await expect(anchor).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовая навигация и слоты',
  render: () => ({
    components: { D1Anchor },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Anchor
            name="wiki-basic"
            label="Basic Anchor"
            :shift="64"
            behavior="smooth"
          />
          <D1Anchor
            name="wiki-object-icon"
            label="Object Icon Anchor"
            :icon-link="{ icon: 'link', turn: true }"
          />
          <D1Anchor name="wiki-slot">
            Default Slot Anchor
          </D1Anchor>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const links = canvasElement.querySelectorAll('.d1-anchor')
    await expect(links.length).toBe(3)
    await expect(links[0]).toHaveAttribute('href', '#wiki-basic')
    await expect(links[0]).toHaveAttribute('aria-current', 'page')
    await expect(links[2]).toHaveTextContent('Default Slot Anchor')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Режим копирования в буфер обмена',
  render: () => ({
    components: { D1Anchor },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Anchor
            name="wiki-copy"
            label="Copy Permalink"
            is-copy
            :delay-hide="600"
            text-copied-clipboard="Copied!"
          />
          <D1Anchor
            name="wiki-copy-slot"
            label="Custom Tooltip Slot"
            is-copy
            tooltip-label="Saved"
          >
            <template #tooltip>
              <span>Permalink ready</span>
            </template>
          </D1Anchor>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const links = canvasElement.querySelectorAll('.d1-anchor')
    await expect(links.length).toBe(2)
    await expect(links[0]).toHaveAttribute('role', 'button')
    await expect(links[0]).not.toHaveAttribute('href')
    await expect(links[0]).toHaveAttribute('tabindex', '0')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скрытый якорь и программный вызов go()',
  render: () => ({
    components: { D1Anchor },
    setup() {
      const targetAnchor = ref<AnchorExpose | null>(null)
      const navigated = ref(false)
      const onGo = () => {
        targetAnchor.value?.go()
        navigated.value = true
      }
      return { targetAnchor, navigated, onGo }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onGo">
              Go to Hidden Anchor
            </button>
            <span data-testid="anchor-go-status">navigated:{{ navigated }}</span>
          </div>
          <D1Anchor
            ref="targetAnchor"
            name="wiki-hidden-target"
            hide
            :shift="32"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hiddenAnchor = canvasElement.querySelector('a[name="wiki-hidden-target"]')
    await expect(hiddenAnchor).toBeInTheDocument()
    await expect(hiddenAnchor).toHaveAttribute('aria-hidden', 'true')

    const goButton = canvas.getByRole('button', { name: 'Go to Hidden Anchor' })
    await userEvent.click(goButton)
    await expect(canvas.getByTestId('anchor-go-status')).toHaveTextContent('navigated:true')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Свойства, числовой 0, отсутствие name, параметры скролла и ARIA',
  render: () => ({
    components: { D1Anchor },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="anchor-zero">
            <D1Anchor
              name="test-zero"
              :label="0"
              label-id="test-anchor-zero-id"
              shift="16"
              behavior="auto"
              block="center"
              inline="nearest"
            />
          </div>
          <div data-testid="anchor-copy-icon-only">
            <D1Anchor
              name="test-copy-only"
              is-copy
              icon-tag="tag"
              icon-content-copy="content_copy"
              :delay-hide="400"
              text-copied-clipboard="Copied link"
              tooltip-label="Link"
              tooltip-description="Copied to clipboard"
              :tooltip-attrs="{ arrowShow: true }"
            />
          </div>
          <div data-testid="anchor-implicit-hide">
            <D1Anchor name="test-implicit-hide"/>
          </div>
          <div data-testid="anchor-no-name">
            <D1Anchor label="Should not render"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const zeroLink = canvasElement.querySelector('[data-testid="anchor-zero"] a')
    await expect(zeroLink).toHaveAttribute('href', '#test-zero')
    await expect(zeroLink).toHaveAttribute('aria-current', 'page')
    await expect(zeroLink).toHaveTextContent('0')
    await expect(canvasElement.querySelector('#test-anchor-zero-id')).toBeInTheDocument()

    const copyOnlyLink = canvasElement.querySelector('[data-testid="anchor-copy-icon-only"] a')
    await expect(copyOnlyLink).toHaveAttribute('role', 'button')
    await expect(copyOnlyLink).not.toHaveAttribute('href')

    const implicitHideLink = canvasElement.querySelector('[data-testid="anchor-implicit-hide"] a')
    await expect(implicitHideLink).toHaveAttribute('aria-hidden', 'true')
    await expect(implicitHideLink).toHaveAttribute('name', 'test-implicit-hide')

    const noNameLink = canvasElement.querySelector('[data-testid="anchor-no-name"] a')
    await expect(noNameLink).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{lt as a,H as c,X as i,J as n,$ as o,Y as r,V as s,q as t};