import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Rt as a,S as o,Tn as s,an as c,bn as l,f as ee,gn as u,lt as te,mn as d,s as ne,vn as re,vr as ie,y as ae,yr as oe}from"./iframe-DVSrIVEG.js";import{t as se}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as f,t as ce}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as le,t as ue}from"./DescriptionInclude-QkwIdXye-C_bXA2Pl.js";import{n as de,t as et}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as tt,t as p}from"./LabelInclude-BRtY_5wC-CwoejsAw.js";import{a as m,o as nt}from"./D1Icon-C25Ab_cT.js";import{n as rt,t as it}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as at,f as ot,n as st,o as ct,s as lt,t as ut}from"./wiki-DjMatuzr.js";import{a as dt,o as en}from"./D1Actions-7B9bCKCh.js";import{a as tn,o as h}from"./D1Button-DbGFmBiT.js";import{n as nn,t as rn}from"./Button-D1hyZswr.js";import{n as an,t as on}from"./Actions-pSXSPSae.js";import{a as g,n as sn,o as cn,t as ln}from"./D1AlertLink-CIaiPBlt.js";import{n as un,t as dn}from"./Icon-CXIToPBF.js";var _,v,y,b,x;function S(){return(S=e((()=>{ee(),d(),dt(),cn(),tn(),nt(),ce(),ue(),de(),tt(),rt(),_=class{hide;emits;constructor(e,t){this.hide=e,this.emits=t}onClose=()=>{this.hide().setHide(!0)};onTransition=e=>{let t=this.hide();e.propertyName===`opacity`&&e.target===e.currentTarget&&t.isHide&&!t.destroy.value&&(t.setDestroy(!0),this.emits?.(`close`))}},v=class{naming;constructor(e){this.naming=e}destroy=i(!1);hide=i(!1);get classes(){return{[this.naming.getStatusClass(`hide`)]:this.hide.value}}get isHide(){return this.hide.value}setDestroy(e){return this.destroy.value=e,this}setHide(e){return this.hide.value=e,this}},y=class extends ae{constructorItems={actions:{item:en,canCreate:()=>!!(!this.props.actionsHide&&(a(this.props.actionsList)||a(this.props.actionsSecondary)||a(this.props.actionsAttrs?.list)||a(this.props.actionsAttrs?.listSecondary))),parameters:()=>[this.props,this.naming,this.components,void 0,void 0,this.emits]},alertEvent:{item:_,canCreate:()=>!!this.props.closeButton||this.callInstance(`hide`,e=>e.isHide,!1),parameters:()=>[()=>this.i(`hide`),this.emits]},button:{item:h,canCreate:()=>te(this.props.button),parameters:()=>[void 0,this.naming,this.components,()=>{if(te(this.props.button)){let e=o(this.props.button,void 0,`label`,!0);if(a(e))return r({onClick:this.i(`event`).onClick},e)}return{}}]},buttonClose:{item:h,canCreate:()=>!!this.props.closeButton,parameters:()=>[void 0,this.naming,this.components,()=>this.props.closeButton?{icon:this.props.iconClose,class:this.naming.getSubClass(`buttonClose`),onClick:this.i(`alertEvent`).onClose,...f.label(this.i(`text`).close)}:{},`buttonClose`]},description:{item:le,canCreate:()=>le.is(this.props,this.slots),parameters:()=>[this.props,this.naming,this.slots]},event:{item:et,parameters:()=>[void 0,void 0,this.emits]},hide:{item:v,canCreate:()=>!!this.props.closeButton,parameters:()=>[this.naming]},icon:{item:m,canCreate:()=>m.is(this.props),parameters:()=>[this.props,this.naming,this.components]},label:{item:p,canCreate:()=>p.is(this.props,this.slots),parameters:()=>[this.props,this.naming,void 0,this.slots]},link:{item:g,canCreate:()=>g.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits]},text:{item:it,parameters:()=>[this.props]}};get aria(){return{...f.role(this.props.role),...f.live(this.props.ariaLive),...f.labelledby(this.callInstance(`label`,e=>e.is?e.id:void 0)),...f.describedby(this.callInstance(`description`,e=>e.is?e.id:void 0))}}get binds(){return{onTransitionend:this.onTransition,...this.aria}}get classes(){return this.callInstance(`hide`,e=>e.classes,{})}isDestroy(){return this.callInstance(`hide`,e=>e.destroy.value,!1)}onTransition=e=>{this.callInstance(`alertEvent`,t=>t.onTransition(e))}},b={role:`alert`,itemCenter:!0},x=class extends ne{item;constructor(e,t,n,r=y){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderBody=()=>c(this.slots?.body)?[l(`div`,this.getKeyClass(`body`),this.initSlot(`body`))]:[];renderContext=()=>l(`div`,this.getKeyClass(`context`),[...this.item.callInstance(`label`,e=>e.render(),[]),...this.item.callInstance(`description`,e=>e.render(),[]),...this.renderBody(),...this.item.callInstance(`link`,e=>e.render(),[]),...this.item.callInstance(`actions`,e=>e.render(),[])]);renderTrailing=()=>{let e=[...this.item.callInstance(`button`,e=>e.render(),[])];return c(this.slots?.trailing)&&this.initSlot(`trailing`,e),e.length>0?[l(`div`,this.getKeyClass(`trailing`),e)]:[]};initClasses(){return{main:this.item.classes,icon:this.naming.getSubClass(`icon`),trailing:this.naming.getSubClass(`trailing`),context:this.naming.getSubClass(`context`),label:this.naming.getSubClass(`label`),description:this.naming.getSubClass(`description`),body:this.naming.getSubClass(`body`),button:this.naming.getSubClass(`button`),buttons:this.naming.getSubClass(`buttons`),buttonClose:this.naming.getSubClass(`buttonClose`),links:this.naming.getSubClass(`links`),linksItem:this.naming.getSubClass(`links__item`),actions:this.naming.getSubClass(`actions`)}}initExpose(){return{}}initRender(){if(this.item.isDestroy())return;let e=[...this.item.callInstance(`icon`,e=>e.render(),[]),this.renderContext(),...this.renderTrailing(),...this.item.callInstance(`buttonClose`,e=>e.render(),[])];return l(`div`,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}initStyles(){return{}}}})))()}var C;function w(){return(w=e((()=>{sn(),C=ln})))()}var T,E;function D(){return(D=e((()=>{S(),T={palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},E={...b,iconClose:`close`,secondary:!0}})))()}var O;function k(){return(k=e((()=>{d(),ee(),S(),un(),nn(),an(),w(),D(),O=re({name:`D1Alert`,inheritAttrs:!1,__name:`D1Alert`,props:s({label:{},labelId:{},description:{},descriptionId:{},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},links:{},linksAttrs:{},actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},role:{},ariaLive:{},textClose:{type:[String,Function]},button:{},iconClose:{},closeButton:{type:Boolean},itemCenter:{type:Boolean},primary:{type:Boolean},secondary:{type:Boolean},palette:{}},E),emits:[`link`,`linkLite`,`actions`,`actionsLite`,`click`,`clickLite`,`close`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=u(()=>({main:{"d1-alert":!0,"d1-alert--itemCenter":a.itemCenter,"d1-alert--primary":a.primary,"d1-alert--secondary":a.secondary&&!a.primary,[`d1-palette d1-palette--${a.palette}`]:n(T.palette,a.palette)}})),s=u(()=>({})),c=new x(`d1.alert`,a,{emits:i,classes:o,styles:s,components:{icon:dn,button:rn,actions:on,alertLink:C},compMod:{actions:{padding:`none`,paddingByIndent:!1},buttonClose:{secondary:!0,roundedFull:!0,size:`xs`,inverse:!0}}}),l=c.render();return t(c.expose()),l}})})))()}var A;function j(){return(j=e((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=e((()=>{ut(),D(),M=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`(ConstrBind<ButtonProps>[] & Record<string, any> & { key?: string ; class?: ConstrClass | undefined; style?: ConstrStyles | undefined; }) | undefined`},{name:`actionsSecondary`,type:`(ConstrBind<ButtonProps>[] & Record<string, any> & { key?: string ; class?: ConstrClass | undefined; style?: ConstrStyles | undefined; }) | undefined`},{name:`ariaLive`,type:`string`,option:[`off`,`polite`,`assertive`]},{name:`button`,type:`string | number | ConstrBind<ButtonProps>`},{name:`closeButton`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconClose`,type:`string`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`itemCenter`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`links`,type:`ConstrBind<AlertLinkProps>[]`},{name:`linksAttrs`,type:`ConstrBind<AlertLinkProps>`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`primary`,type:`boolean`},{name:`role`,type:`string`},{name:`secondary`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`textClose`,type:`TextValue`}],N=[{name:`body`,description:`Body content slot / Слот основного содержимого тела оповещения`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Trailing content slot / Слот содержимого правой (хвостовой) области`,properties:[{name:`props`,type:`(any) | undefined`}]}],P=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event triggered after the alert finishes its close transition / Событие, вызываемое после завершения анимации закрытия оповещения`},{name:`link`,description:`Event triggered on clicking an alert link / Событие, вызываемое при клике на ссылку оповещения`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`linkLite`,description:`Event triggered on clicking an alert link (without mouse event) / Событие, вызываемое при клике на ссылку оповещения (без события мыши)`,properties:[{name:`value`,type:`EventClickValue`}]}],F={component:`Alert`,props:M,slots:N,events:P,defaults:E,wikiDesign:st}})))()}var L;function R(){return(R=e((()=>{ot(),ct(),I(),L=new at(F.component,F.props,F.defaults,F.wikiDesign,lt,se)})))()}var er=t({Alert:()=>W,AlertActionsAndLinks:()=>J,AlertBasic:()=>G,AlertButton:()=>q,AlertCloseButton:()=>K,AlertSlots:()=>Y,AlertTestActionsAndLinksConfig:()=>Q,AlertTestAlignmentAndAria:()=>Z,AlertTestIcons:()=>X,__namedExportsOrder:()=>tr,default:()=>U}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,tr;function $(){return($=e((()=>{ie(),j(),R(),d(),oe(),{expect:z,within:B,userEvent:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/Alert`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},W={args:{selected:!0,button:`test`,closeButton:!0},render:e=>({components:{D1Alert:A},setup:()=>({args:e}),template:`
      <D1Alert v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-alert`);await z(t).toBeInTheDocument(),await z(t).toHaveAttribute(`role`,`alert`)}},G={name:`Базовые`,render:()=>({components:{D1Alert:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Default Alert"
            description="This is a simple contextual alert message."
          />
          <D1Alert
            label="Alert with Icon"
            description="Alert message paired with a leading icon."
            icon="info"
          />
          <D1Alert
            label="Top Aligned Multi-line Alert"
            description="Use itemCenter set to false for longer multi-line descriptions so the icon stays anchored to the first line."
            icon="info"
            :item-center="false"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-alert`);await z(t.length).toBe(3),await z(t[0]).toHaveClass(`d1-alert--itemCenter`),await z(t[2]).not.toHaveClass(`d1-alert--itemCenter`)}},K={name:`Закрываемое с кнопкой закрытия`,render:()=>({components:{D1Alert:A},setup(){let e=i(0),t=i(0);return{closedCount:e,alertKey:t,onClose:()=>{e.value+=1},onRestore:()=>{t.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            :key="alertKey"
            label="Dismissible Alert"
            description="Click the close button to trigger the hide transition and emit close."
            icon="info"
            close-button
            text-close="Dismiss notice"
            @close="onClose"
          />
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onRestore">Restore Alert</button>
            <span data-testid="close-count">closed:{{ closedCount }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e),r=e.querySelector(`.d1-alert`),i=r.querySelector(`.d1-alert__buttonClose`);await z(i).toBeInTheDocument(),await z(i).toHaveAttribute(`aria-label`,`Dismiss notice`),await t(`Click close button and finish opacity transition`,async()=>{await V.click(i),await z(r).toHaveClass(`d1-alert--hide`),r.dispatchEvent(new TransitionEvent(`transitionend`,{propertyName:`opacity`})),await H(async()=>{await z(n.getByTestId(`close-count`).textContent).toBe(`closed:1`)}),await z(e.querySelector(`.d1-alert`)).toBeNull()}),await t(`Restore dismissed alert`,async()=>{await V.click(n.getByRole(`button`,{name:`Restore Alert`})),await H(async()=>{await z(e.querySelector(`.d1-alert`)).toBeInTheDocument()})})}},q={name:`Хвостовая кнопка и события клика`,render:()=>({components:{D1Alert:A},setup(){let e=i(`none`);return{lastClick:e,onClickLite:t=>{e.value=`clickLite:`+String(t.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Sync completed"
            description="Click the trailing button to undo the latest synchronization."
            icon="info"
            :button="{ label: 'Undo', value: 'undo-sync' }"
            @click-lite="onClickLite"
          />
          <div class="wiki-storybook-card" data-testid="button-output">{{ lastClick }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e),r=e.querySelector(`.d1-alert__trailing button`);await z(r).toBeInTheDocument(),await t(`Click trailing button`,async()=>{await V.click(r),await z(n.getByTestId(`button-output`).textContent).toBe(`clickLite:undo-sync`)})}},J={name:`Встроенные ссылки и кнопки действий`,render:()=>({components:{D1Alert:A},setup(){let e=i(`none`);return{lastEvent:e,onLinkLite:t=>{e.value=`linkLite:`+String(t.value)},onActionsLite:t=>{e.value=`actionsLite:`+String(t.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Actions and Links"
            description="Detailed notification with interactive inline links and action buttons."
            icon="info"
            :links="[
              { label: 'View changelog', value: 'changelog' },
              { label: 'Migration guide', value: 'migration' }
            ]"
            :actions-list="[
              { label: 'Accept', value: 'accept' }
            ]"
            :actions-secondary="[
              { label: 'Learn more', value: 'learn-more' }
            ]"
            @link-lite="onLinkLite"
            @actions-lite="onActionsLite"
          />
          <div class="wiki-storybook-card" data-testid="actions-links-output">{{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e);await t(`Click inline link`,async()=>{await V.click(n.getByText(`View changelog`)),await z(n.getByTestId(`actions-links-output`).textContent).toBe(`linkLite:changelog`)}),await t(`Click primary action button`,async()=>{await V.click(n.getByText(`Accept`)),await z(n.getByTestId(`actions-links-output`).textContent).toBe(`actionsLite:accept`)})}},Y={name:`Настройка слотов`,render:()=>({components:{D1Alert:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert icon="star">
            <template #default>
              <span data-testid="slot-default">Custom Default Label</span>
            </template>
            <template #description>
              <span data-testid="slot-description">Custom description slot content.</span>
            </template>
            <template #body>
              <div data-testid="slot-body">Custom body slot content.</div>
            </template>
            <template #trailing>
              <span data-testid="slot-trailing">Trailing Slot</span>
            </template>
          </D1Alert>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=B(e);await z(t.getByTestId(`slot-default`)).toBeInTheDocument(),await z(t.getByTestId(`slot-description`)).toBeInTheDocument(),await z(t.getByTestId(`slot-body`)).toBeInTheDocument(),await z(t.getByTestId(`slot-trailing`)).toBeInTheDocument()}},X={name:`Тест: Модификаторы иконок (icon, iconTrailing, iconTurn, iconDir, iconHide, iconAttrs)`,render:()=>({components:{D1Alert:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Icons Test"
            icon="info"
            icon-trailing="chevron_right"
            icon-turn
            icon-dir
            :icon-attrs="{ 'data-custom-icon': 'yes' }"
          />
          <D1Alert
            label="Hidden Icon Test"
            icon="info"
            icon-hide
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-alert`);await z(t.length).toBe(2);let n=t[0].querySelector(`.d1-alert__icon`),r=t[0].querySelector(`.d1-alert__trailing`);await z(n).toBeInTheDocument(),await z(r).toBeInTheDocument(),await z(n).toHaveAttribute(`data-custom-icon`,`yes`);let i=t[1].querySelector(`.d1-alert__icon`);await z(i).toBeInTheDocument()}},Z={name:`Тест: ARIA-атрибуты, пользовательские ID, числовые 0 и защита пустых links`,render:()=>({components:{D1Alert:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            role="status"
            aria-live="polite"
            :label="0"
            :description="0"
            :button="0"
            label-id="alert-test-label-id"
            description-id="alert-test-desc-id"
            :links="[]"
            :item-center="false"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-alert`);await z(t).toHaveAttribute(`role`,`status`),await z(t).toHaveAttribute(`aria-live`,`polite`),await z(t).toHaveAttribute(`aria-labelledby`,`alert-test-label-id`),await z(t).toHaveAttribute(`aria-describedby`,`alert-test-desc-id`),await z(t).not.toHaveClass(`d1-alert--itemCenter`),await z(t.querySelector(`#alert-test-label-id`)?.textContent).toBe(`0`),await z(t.querySelector(`#alert-test-desc-id`)?.textContent).toBe(`0`),await z(t.querySelector(`.d1-alert__trailing button`)?.textContent?.trim()).toBe(`0`),await z(t.querySelector(`.d1-alert__links`)).toBeNull()}},Q={name:`Тест: Настройка actionsHide, actionsAttrs и linksAttrs`,render:()=>({components:{D1Alert:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Hidden Actions Alert"
            :actions-list="[{ label: 'Should Hide' }]"
            actions-hide
          />
          <D1Alert
            label="Custom Attrs Alert"
            :links="[{ label: 'Link A' }, { label: 'Link B' }]"
            :links-attrs="{ divider: false }"
            :actions-attrs="{ list: [{ label: 'From Attrs' }] }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-alert`);await z(t.length).toBe(2),await z(t[0].querySelector(`.d1-alert__actions`)).toBeNull(),await z(t[1].querySelector(`.d1-alert__actions`)).toBeInTheDocument(),await z(t[1].querySelectorAll(`.d1-alert__links a`).length).toBe(2)}},tr=[`Alert`,`AlertBasic`,`AlertCloseButton`,`AlertButton`,`AlertActionsAndLinks`,`AlertSlots`,`AlertTestIcons`,`AlertTestAlignmentAndAria`,`AlertTestActionsAndLinksConfig`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    selected: true,
    button: 'test',
    closeButton: true
  },

  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Alert },
    setup: () => ({ args }),
    template: \`
      <D1Alert v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-alert')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'alert')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Default Alert"
            description="This is a simple contextual alert message."
          />
          <D1Alert
            label="Alert with Icon"
            description="Alert message paired with a leading icon."
            icon="info"
          />
          <D1Alert
            label="Top Aligned Multi-line Alert"
            description="Use itemCenter set to false for longer multi-line descriptions so the icon stays anchored to the first line."
            icon="info"
            :item-center="false"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const alerts = canvasElement.querySelectorAll('.d1-alert')
    await expect(alerts.length).toBe(3)
    await expect(alerts[0]).toHaveClass('d1-alert--itemCenter')
    await expect(alerts[2]).not.toHaveClass('d1-alert--itemCenter')
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Закрываемое с кнопкой закрытия',
  render: () => ({
    components: { D1Alert },
    setup() {
      const closedCount = ref(0)
      const alertKey = ref(0)
      const onClose = () => {
        closedCount.value += 1
      }
      const onRestore = () => {
        alertKey.value += 1
      }
      return { closedCount, alertKey, onClose, onRestore }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            :key="alertKey"
            label="Dismissible Alert"
            description="Click the close button to trigger the hide transition and emit close."
            icon="info"
            close-button
            text-close="Dismiss notice"
            @close="onClose"
          />
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onRestore">Restore Alert</button>
            <span data-testid="close-count">closed:{{ closedCount }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const alertElement = canvasElement.querySelector('.d1-alert') as HTMLElement
    const closeButton = alertElement.querySelector('.d1-alert__buttonClose') as HTMLButtonElement

    await expect(closeButton).toBeInTheDocument()
    await expect(closeButton).toHaveAttribute('aria-label', 'Dismiss notice')

    await step('Click close button and finish opacity transition', async () => {
      await userEvent.click(closeButton)
      await expect(alertElement).toHaveClass('d1-alert--hide')

      alertElement.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'opacity' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('close-count').textContent).toBe('closed:1')
      })
      await expect(canvasElement.querySelector('.d1-alert')).toBeNull()
    })

    await step('Restore dismissed alert', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Restore Alert' }))
      await waitFor(async () => {
        await expect(canvasElement.querySelector('.d1-alert')).toBeInTheDocument()
      })
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Хвостовая кнопка и события клика',
  render: () => ({
    components: { D1Alert },
    setup() {
      const lastClick = ref('none')
      const onClickLite = (payload: EventClickValue) => {
        lastClick.value = 'clickLite:' + String(payload.value)
      }
      return { lastClick, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Sync completed"
            description="Click the trailing button to undo the latest synchronization."
            icon="info"
            :button="{ label: 'Undo', value: 'undo-sync' }"
            @click-lite="onClickLite"
          />
          <div class="wiki-storybook-card" data-testid="button-output">{{ lastClick }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const trailingButton = canvasElement.querySelector('.d1-alert__trailing button') as HTMLButtonElement
    await expect(trailingButton).toBeInTheDocument()

    await step('Click trailing button', async () => {
      await userEvent.click(trailingButton)
      await expect(canvas.getByTestId('button-output').textContent).toBe('clickLite:undo-sync')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Встроенные ссылки и кнопки действий',
  render: () => ({
    components: { D1Alert },
    setup() {
      const lastEvent = ref('none')
      const onLinkLite = (payload: EventClickValue) => {
        lastEvent.value = 'linkLite:' + String(payload.value)
      }
      const onActionsLite = (payload: EventClickValue) => {
        lastEvent.value = 'actionsLite:' + String(payload.value)
      }
      return { lastEvent, onLinkLite, onActionsLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Actions and Links"
            description="Detailed notification with interactive inline links and action buttons."
            icon="info"
            :links="[
              { label: 'View changelog', value: 'changelog' },
              { label: 'Migration guide', value: 'migration' }
            ]"
            :actions-list="[
              { label: 'Accept', value: 'accept' }
            ]"
            :actions-secondary="[
              { label: 'Learn more', value: 'learn-more' }
            ]"
            @link-lite="onLinkLite"
            @actions-lite="onActionsLite"
          />
          <div class="wiki-storybook-card" data-testid="actions-links-output">{{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Click inline link', async () => {
      await userEvent.click(canvas.getByText('View changelog'))
      await expect(canvas.getByTestId('actions-links-output').textContent).toBe('linkLite:changelog')
    })

    await step('Click primary action button', async () => {
      await userEvent.click(canvas.getByText('Accept'))
      await expect(canvas.getByTestId('actions-links-output').textContent).toBe('actionsLite:accept')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Настройка слотов',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert icon="star">
            <template #default>
              <span data-testid="slot-default">Custom Default Label</span>
            </template>
            <template #description>
              <span data-testid="slot-description">Custom description slot content.</span>
            </template>
            <template #body>
              <div data-testid="slot-body">Custom body slot content.</div>
            </template>
            <template #trailing>
              <span data-testid="slot-trailing">Trailing Slot</span>
            </template>
          </D1Alert>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('slot-default')).toBeInTheDocument()
    await expect(canvas.getByTestId('slot-description')).toBeInTheDocument()
    await expect(canvas.getByTestId('slot-body')).toBeInTheDocument()
    await expect(canvas.getByTestId('slot-trailing')).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Модификаторы иконок (icon, iconTrailing, iconTurn, iconDir, iconHide, iconAttrs)',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Icons Test"
            icon="info"
            icon-trailing="chevron_right"
            icon-turn
            icon-dir
            :icon-attrs="{ 'data-custom-icon': 'yes' }"
          />
          <D1Alert
            label="Hidden Icon Test"
            icon="info"
            icon-hide
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const alerts = canvasElement.querySelectorAll('.d1-alert')
    await expect(alerts.length).toBe(2)

    const firstLeadingIcon = alerts[0].querySelector('.d1-alert__icon')
    const firstTrailingIcon = alerts[0].querySelector('.d1-alert__trailing')
    await expect(firstLeadingIcon).toBeInTheDocument()
    await expect(firstTrailingIcon).toBeInTheDocument()
    await expect(firstLeadingIcon).toHaveAttribute('data-custom-icon', 'yes')

    const hiddenIcon = alerts[1].querySelector('.d1-alert__icon')
    await expect(hiddenIcon).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ARIA-атрибуты, пользовательские ID, числовые 0 и защита пустых links',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            role="status"
            aria-live="polite"
            :label="0"
            :description="0"
            :button="0"
            label-id="alert-test-label-id"
            description-id="alert-test-desc-id"
            :links="[]"
            :item-center="false"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const alertElement = canvasElement.querySelector('.d1-alert') as HTMLElement
    await expect(alertElement).toHaveAttribute('role', 'status')
    await expect(alertElement).toHaveAttribute('aria-live', 'polite')
    await expect(alertElement).toHaveAttribute('aria-labelledby', 'alert-test-label-id')
    await expect(alertElement).toHaveAttribute('aria-describedby', 'alert-test-desc-id')
    await expect(alertElement).not.toHaveClass('d1-alert--itemCenter')

    await expect(alertElement.querySelector('#alert-test-label-id')?.textContent).toBe('0')
    await expect(alertElement.querySelector('#alert-test-desc-id')?.textContent).toBe('0')
    await expect(alertElement.querySelector('.d1-alert__trailing button')?.textContent?.trim()).toBe('0')
    await expect(alertElement.querySelector('.d1-alert__links')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Настройка actionsHide, actionsAttrs и linksAttrs',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Hidden Actions Alert"
            :actions-list="[{ label: 'Should Hide' }]"
            actions-hide
          />
          <D1Alert
            label="Custom Attrs Alert"
            :links="[{ label: 'Link A' }, { label: 'Link B' }]"
            :links-attrs="{ divider: false }"
            :actions-attrs="{ list: [{ label: 'From Attrs' }] }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const alerts = canvasElement.querySelectorAll('.d1-alert')
    await expect(alerts.length).toBe(2)

    await expect(alerts[0].querySelector('.d1-alert__actions')).toBeNull()
    await expect(alerts[1].querySelector('.d1-alert__actions')).toBeInTheDocument()
    await expect(alerts[1].querySelectorAll('.d1-alert__links a').length).toBe(2)
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{K as a,$ as c,q as i,L as l,J as n,Y as o,G as r,er as s,W as t,R as u};