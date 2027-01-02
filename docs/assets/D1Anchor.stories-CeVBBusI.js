import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as v,J,O,Pr as a,Tn as o,Vn as s,Yn as c,a as ee,b as te,bi as ne,dr as re,fr as y,i as ie,or as u,rr as ae,rt as _,tn as oe,v as se,yi as ce}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as p,t as m}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as le,t as h}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as ue,t as de}from"./getClassTagAStatic-Cg4aKyNE-i_iOFTiD.js";import{n as et,t as g}from"./LabelInclude-DVJTFCyu-xZj2OvAP.js";import{d,f,l,n as b,o as tt,t as nt}from"./wiki-_4Is9OVk.js";import{n as rt,t as it}from"./Icon-nMBRmcMw.js";import{a as at,o as ot}from"./D1Tooltip-BWmNLMGx.js";import{n as st,t as ct}from"./Tooltip-Fn2EGlXf.js";var x,S,C,w,T,E,D,i;function k(){return(k=U((()=>{s(),te(),m(),et(),h(),at(),ue(),x=1024,S=class extends se{props;href;to;tooltip;unmounted=!1;constructor(e,t,v,J){super(),this.props=e,this.href=t,this.to=v,this.tooltip=J}copy=a(!1);isCopy(){return!!this.copy.value}onClick=e=>{if(e.preventDefault(),!this.unmounted){if(this.props.isCopy){let e=this.href().getLink();e&&oe(e).then(e=>{e&&!this.unmounted&&this.toCopy()}).catch(()=>{})}else this.to().go()}};onKeydown=e=>{this.props.isCopy&&!e.isComposing&&(e.key===`Enter`||e.key===` `||e.code===`Space`)&&this.onClick(e)};onMounted=()=>{this.unmounted=!1};onUnmounted=()=>{this.unmounted=!0,this.stopTimeout()};toCopy(){this.copy.value=!0,this.tooltip()?.open(),this.startTimeout(()=>{this.unmounted||(this.copy.value=!1,this.tooltip()?.close())},this.props.delayHide??x)}},C=class{props;static is(e){return!!e?.name}constructor(e){this.props=e}get href(){if(this.props.name)return`#${this.props.name}`}is(){return!!this.href}get(){return this.href}getLink(){let e=this.href;return e?o()?`${location.origin}${location.pathname}${location.search}${e}`:e:``}},w=class e{props;event;static is(t){return!!e.resolveIcon(t)}static resolveIcon(e){if(e&&!e.hide)return e.isCopy?e.iconTag:e.iconLink}constructor(e,t){this.props=e,this.event=t}get binds(){let e=this.props.isCopy?v(this.props.iconContentCopy)?this.props.iconContentCopy:this.props.iconContentCopy?.icon:void 0;return ee(this.icon??void 0,{iconActive:e,active:this.props.isCopy?this.event().isCopy():!1},`icon`)}get icon(){return e.resolveIcon(this.props)}is(){return!!this.icon}},T=class{props;element;href;constructor(e,t,v){this.props=e,this.element=t,this.href=v}go(){if(this.element.value&&o()){_(this.element.value,{behavior:this.props.behavior,block:this.props.block,inline:this.props.inline},J(this.props.shift));let e=this.href().get();e&&history.replaceState({},``,e)}}},E=class extends ie{frameId;constructorItems={event:{item:S,parameters:()=>[this.props,()=>this.i(`href`),()=>this.i(`to`),()=>this.callInstance(`tooltip`,e=>e)]},href:{item:C,canCreate:()=>C.is(this.props),parameters:()=>[this.props]},icon:{item:w,canCreate:()=>w.is(this.props),parameters:()=>[this.props,()=>this.i(`event`)]},label:g.getConstrItem(this.props,this.naming,this.slots),text:le.getConstrItem(this.props),to:{item:T,parameters:()=>[this.props,this.element,()=>this.i(`href`)]},tooltip:{item:ot,canCreate:()=>!!(this.props.isCopy&&this.components?.is(`tooltip`)),parameters:()=>[this.props,this.naming,this.components,this.slots,()=>({description:this.i(`text`).copiedClipboard,interactive:!1})]}};get aria(){return this.props.isCopy?p.role(`button`):{}}get binds(){let e={ref:this.element,key:`main`,id:this.props.name,onClick:this.onClick,...this.aria};return this.props.isCopy?{...e,tabindex:0,onKeydown:this.onKeydown}:{...e,href:this.callInstance(`href`,e=>e.get())}}get bindsHide(){return{ref:this.element,key:`main-hide`,id:this.props.name,...p.hidden()}}isHide(){return!!(this.props.hide||!this.props.isCopy&&!this.callInstanceBoolean(`label`,e=>e.is))}isHref(){return C.is(this.props)}isHashMatch(){return!!(o()&&location.hash&&location.hash===this.callInstance(`href`,e=>e.get()))}goIsFocus=()=>{this.frameId=void 0,this.isHashMatch()&&this.i(`to`).go()};onClick=e=>{this.i(`event`).onClick(e)};onKeydown=e=>{this.i(`event`).onKeydown(e)};onMounted=()=>{this.isHashMatch()&&(this.frameId=requestAnimationFrame(this.goIsFocus))};onUnmounted=()=>{this.frameId!==void 0&&typeof cancelAnimationFrame<`u`&&(cancelAnimationFrame(this.frameId),this.frameId=void 0)}},D={shift:64,delayHide:2048},i=class extends O{item;constructor(e,t,v,J=E){super(e,t,v),this.item=this.createLogic(J)}renderChildren=()=>this.props.hide?[]:[...this.item.callInstanceArray(`icon`,e=>e.is()?this.components?.render(`icon`,e.binds)??[]:[]),...this.item.callInstanceArray(`label`,e=>e.render())];renderItem=e=>{let t=[this.classes?.value.main,de(this.naming.getDesign())];return e&&t.push(e.class),[u(`a`,y(this.getAttrs(),this.item.binds,{class:t,style:this.styles?.value}),this.renderChildren())]};renderItemHide=()=>[u(`a`,y(this.getAttrs(),this.item.bindsHide))];renderTooltip=()=>this.item.callInstance(`tooltip`,e=>{let t=e.render({control:e=>this.renderItem(e)});return t.length>0?t:this.renderItem()},()=>this.renderItem());initClasses(){return{main:{},label:this.naming.getSubClass(`label`)}}initExpose(){return{go:()=>this.item.i(`to`).go()}}initRender(){if(this.item.isHref())return this.item.isHide()?this.renderItemHide():this.props.isCopy?this.renderTooltip():this.renderItem()}}})))()}var A;function j(){return(j=U((()=>{k(),A={...D,iconLink:`link`,iconTag:`tag`,iconContentCopy:`content_copy`}})))()}var M;function N(){return(N=U((()=>{s(),k(),rt(),st(),j(),M=ae({name:`D1Anchor`,inheritAttrs:!1,__name:`D1Anchor`,props:re({label:{},labelId:{},tooltipLabel:{},tooltipDescription:{},tooltipAttrs:{},textCopiedClipboard:{type:[String,Function]},shift:{},behavior:{},block:{},inline:{},hide:{type:Boolean},name:{},isCopy:{type:Boolean},iconLink:{},iconTag:{},iconContentCopy:{},delayHide:{}},A),setup(e,{expose:t,emit:v}){let J=c(()=>({main:{"d1-anchor":!0}})),O=c(()=>({})),a=new i(`d1.anchor`,e,{emits:v,classes:J,styles:O,components:{icon:it,tooltip:ct}}),o=a.render();return t(a.expose()),o}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{nt(),j(),I=[{name:`behavior`,type:`string`,option:[`auto`,`instant`,`smooth`]},{name:`block`,type:`string`,option:[`center`,`end`,`nearest`,`start`]},{name:`delayHide`,type:`number`},{name:`hide`,type:`boolean`},{name:`iconContentCopy`,type:`IconValue<IconProps>`},{name:`iconLink`,type:`IconValue<IconProps>`},{name:`iconTag`,type:`IconValue<IconProps>`},{name:`inline`,type:`string`,option:[`center`,`end`,`nearest`,`start`]},{name:`isCopy`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`name`,type:`string`},{name:`shift`,type:`NumberOrString`},{name:`textCopiedClipboard`,type:`TextValue`},{name:`tooltipAttrs`,type:`ConstrBind<TooltipProps>`},{name:`tooltipDescription`,type:`string`},{name:`tooltipLabel`,type:`string`}],L=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`tooltip`,description:`Slot for the tooltip body content / Слот для основного содержимого тултипа`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],R=[],z={component:`Anchor`,props:I,slots:L,events:R,defaults:A,wikiDesign:b}})))()}var V;function H(){return(H=U((()=>{f(),tt(),B(),V=new d(z.component,z.props,z.defaults,z.wikiDesign,l,n)})))()}var t=e({Anchor:()=>r,AnchorCopy:()=>Y,AnchorHideAndExpose:()=>X,AnchorTestPropsAndAria:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),W,G,K,q,r,Y,X,Z,Q;function $(){return($=U((()=>{ce(),F(),H(),s(),ne(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Anchor`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},r={render:e=>({components:{D1Anchor:P},setup:()=>({args:e}),template:`
      <D1Anchor v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`a`);await W(t).toBeInTheDocument()}},Y={name:`Режим копирования в буфер обмена`,render:()=>({components:{D1Anchor:P},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-anchor`);await W(t.length).toBe(2),await W(t[0]).toHaveAttribute(`role`,`button`),await W(t[0]).not.toHaveAttribute(`href`),await W(t[0]).toHaveAttribute(`tabindex`,`0`)}},X={name:`Скрытый якорь и программный вызов go()`,render:()=>({components:{D1Anchor:P},setup(){let e=a(null),t=a(!1);return{targetAnchor:e,navigated:t,onGo:()=>{e.value?.go(),t.value=!0}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=G(e),v=e.querySelector(`a[name="wiki-hidden-target"]`);await W(v).toBeInTheDocument(),await W(v).toHaveAttribute(`aria-hidden`,`true`);let J=t.getByRole(`button`,{name:`Go to Hidden Anchor`});await K.click(J),await W(t.getByTestId(`anchor-go-status`)).toHaveTextContent(`navigated:true`)}},Z={name:`Тест: Свойства, числовой 0, отсутствие name, параметры скролла и ARIA`,render:()=>({components:{D1Anchor:P},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="anchor-zero"] a`);await W(t).toHaveAttribute(`href`,`#test-zero`),await W(t).toHaveAttribute(`aria-current`,`page`),await W(t).toHaveTextContent(`0`),await W(e.querySelector(`#test-anchor-zero-id`)).toBeInTheDocument();let v=e.querySelector(`[data-testid="anchor-copy-icon-only"] a`);await W(v).toHaveAttribute(`role`,`button`),await W(v).not.toHaveAttribute(`href`);let J=e.querySelector(`[data-testid="anchor-implicit-hide"] a`);await W(J).toHaveAttribute(`aria-hidden`,`true`),await W(J).toHaveAttribute(`name`,`test-implicit-hide`);let O=e.querySelector(`[data-testid="anchor-no-name"] a`);await W(O).toBeNull()}},Q=[`Anchor`,`AnchorCopy`,`AnchorHideAndExpose`,`AnchorTestPropsAndAria`],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,Y as n,V as o,X as r,H as s,r as t};