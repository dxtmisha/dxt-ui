import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fn as p,In as h,Pr as d,Vn as f,Yn as m,b,dr as ee,fr as te,i as ne,rr as re,vi as ie,yi as ae}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{a,c,i,l,n,o,r,s,t as _,u}from"./FieldElementInclude-CaOPoU2O-QHtbFEL_.js";import{a as y,i as g}from"./field-CIyQRoj8.js";import{a as x,i as S}from"./mask-CjactWdR.js";import{n as oe,t as se}from"./InputDesignAbstract-CwpoefAb-ttpYFYSH.js";import{d as ce,f as le,n as ue,o as de,s as et,t as tt}from"./wiki-DYkaeY2K.js";import{n as nt,t as C}from"./Mask-BAlEixBR.js";import{n as w,t as T}from"./Field-CYCSPAK5.js";var E,D,O;function k(){return(k=U((()=>{f(),p(),b(),l(),_(),g(),x(),se(),E=class extends ne{constructorItems={attributes:{item:i,parameters:()=>[this.props]},change:{item:a,parameters:()=>[this.props]},code:{item:o,parameters:()=>[this.props]},elementItem:{item:n,parameters:()=>[this.props,this.element]},event:s.getConstrItem(this.props,this.i.bind(this),this.emits,()=>this.callInstance(`form`,e=>e)),field:{item:y,parameters:()=>[this.props,this.naming,this.components,void 0,void 0,()=>this.i(`value`),()=>this.i(`event`)]},form:u.getConstrItem(this.props,this.i.bind(this),()=>this.i(`elementItem`).focus()),mask:{item:S,parameters:()=>[()=>this.bindsMask,this.naming,this.components,void 0,void 0,()=>this.i(`value`),`-`]},validation:r.getConstrItem(this.props,this.i.bind(this),this.isMounted),value:{item:c,parameters:()=>[this.props,()=>this.i(`elementItem`)]}};constructor(e,v,p,h,d,f,m){super(e,v,p,h,d,f,m),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e),this.i(`mask`)}data=m(()=>this.props.socialType&&h.get(this.props.socialType)||void 0);get label(){return this.data.value?.name}get prefix(){return this.data.value?.prefix}get suffix(){return this.data.value?.suffix}get icon(){let e=this.props.socialIcons;return this.props.socialType&&e?.[this.props.socialType]?e[this.props.socialType]:this.data.value?.icon}get binds(){let e=this.i(`event`);return te(this.i(`attributes`).listForInput,{dir:this.data.value?`ltr`:void 0,value:this.i(`value`).item.value,onFocus:e.onFocus,onBlur:e.onBlur,onInput:e.onInput,onChange:e.onChange})}get bindsMask(){return{...this.props,mask:this.data.value?.mask,maskVisible:!1,maskAttrs:this.data.value?{dir:`ltr`,...this.props.maskAttrs}:this.props.maskAttrs}}},D=class extends oe{item;constructor(e,v,p,h=E){super(e,v,p),this.item=this.createLogic(h)}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),...this.item.i(`elementItem`).expose()}}initClasses(){return{main:{}}}getFieldExtra(){return{icon:this.item.icon,label:this.item.label,prefix:this.item.prefix,suffix:this.item.suffix}}},O={type:`text`,autocomplete:`off`,maskVisible:!0}})))()}var A;function j(){return(j=U((()=>{k(),A={...O}})))()}var M;function N(){return(N=U((()=>{f(),k(),nt(),w(),j(),M=re({name:`D1InputSocial`,inheritAttrs:!1,__name:`D1InputSocial`,props:ee({modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},name:{},value:{},mask:{},maskVisible:{type:Boolean},maskNone:{type:Boolean},currency:{},currencyHide:{type:Boolean},fraction:{type:[String,Boolean,Number]},fullOnly:{type:Boolean},language:{},maskAttrs:{},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},caption:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterShow:{type:Boolean},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},readonly:{type:Boolean},href:{},target:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},spaceValue:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},placeholder:{},type:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},inputAttrs:{},autocomplete:{},socialType:{},socialIcons:{}},A),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:v,emit:p}){let h=m(()=>({main:{"d1-inputSocial":!0}})),d=m(()=>({})),f=new D(`d1.inputSocial`,e,{emits:p,classes:h,styles:d,components:{mask:C,field:T},compMod:{field:{iconAttrs:{rounded:`auto`}}}}),b=f.render();return v(f.expose()),b}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{tt(),j(),I=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`autocomplete`,type:`string`},{name:`autofocus`,type:`boolean`},{name:`cancel`,type:`string`,option:[`auto`,`always`,`none`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`currency`,type:`string`},{name:`currencyHide`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`fraction`,type:`MaskFractionItem`},{name:`fullOnly`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`language`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`mask`,type:`string | ConstrBind<MaskProps>`},{name:`maskAttrs`,type:`ConstrBind<MaskProps>`},{name:`maskNone`,type:`boolean`},{name:`maskVisible`,type:`boolean`},{name:`modelValue`,type:`string`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<string>`},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`socialIcons`,type:`Partial<Record<InputSocialTypeValue, string>>`},{name:`socialType`,type:`string`,option:`alipay.baidu.dingtalk.discord.douyin.dzen.facebook.github.gitlab.habr.instagram.line.linkedin.medium.messenger.ok.pinterest.qq.reddit.skype.snapchat.telegram.tiktok.tumblr.twitter.viber.vk.wechat.weibo.whatsapp.x.xiaohongshu.youtube.zalo.zhihu.alipay.baidu.dingtalk.discord.douyin.dzen.facebook.github.gitlab.habr.instagram.line.linkedin.medium.messenger.ok.pinterest.qq.reddit.skype.snapchat.telegram.tiktok.tumblr.twitter.viber.vk.wechat.weibo.whatsapp.x.xiaohongshu.youtube.zalo.zhihu`.split(`.`)},{name:`spaceValue`,type:`string`},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textCancel`,type:`TextValue`},{name:`type`,type:`string`,option:[`number`,`text`,`search`,`number-format`,`currency`,`email`,`password`,`datetime`,`date`,`year-month`,`time`,`hour-minute`,`tel`,`url`,`checkbox`,`radio`]},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],L=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],R=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],z={component:`InputSocial`,props:I,slots:L,events:R,defaults:A,wikiDesign:ue}})))()}var V;function H(){return(H=U((()=>{le(),de(),B(),V=new ce(z.component,z.props,z.defaults,z.wikiDesign,et,t)})))()}var v=e({InputSocial:()=>J,InputSocialTestIconsStatesAndSlots:()=>Z,InputSocialTypes:()=>Y,InputSocialVModel:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=U((()=>{ie(),F(),H(),f(),ae(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/InputSocial`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},J={},Y={name:`Типы социальных сетей`,render:()=>({components:{D1InputSocial:P},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputSocial social-type="telegram" label="Telegram" />
          <D1InputSocial social-type="whatsapp" label="WhatsApp" />
          <D1InputSocial social-type="instagram" label="Instagram" />
          <D1InputSocial social-type="vk" label="VK" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let v=G(e);await W(v.getAllByText(`Telegram`).length).toBeGreaterThanOrEqual(1),await W(v.getAllByText(`WhatsApp`).length).toBeGreaterThanOrEqual(1),await W(v.getAllByText(`Instagram`).length).toBeGreaterThanOrEqual(1),await W(v.getAllByText(`VK`).length).toBeGreaterThanOrEqual(1)}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputSocial:P},setup(){return{value:d(``)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="input-social-vmodel-value">Current value: {{ value }}</span>
            <button type="button" class="wiki-storybook-button" @click="value = 'my_name'">Set text</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button-warning" @click="value = ''">Clear</button>
          </div>
          <D1InputSocial
            v-model:value="value"
            social-type="telegram"
            label="Telegram"
            placeholder="Username"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let v=G(e),p=e.querySelector(`input`);await K.click(v.getByRole(`button`,{name:`Set text`})),await W(v.getByTestId(`input-social-vmodel-value`)).toHaveTextContent(`Current value: my_name`),await W(p.value).toContain(`@my`),await K.click(v.getByRole(`button`,{name:`Clear`})),await W(v.getByTestId(`input-social-vmodel-value`)).toHaveTextContent(`Current value:`)}},Z={name:`Тест: socialIcons, валидация, disabled, readonly и слоты`,render:()=>({components:{D1InputSocial:P},setup(){return{socialIcons:{github:`code`},val:d(``)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputSocial
            v-model:value="val"
            social-type="github"
            :social-icons="socialIcons"
            label="GitHub"
            helper-message="Enter GitHub handle"
            validation-message="Invalid handle"
          >
            <template #leading><span>[SocialLead]</span></template>
            <template #trailing><span>[SocialTrail]</span></template>
          </D1InputSocial>
          <D1InputSocial social-type="telegram" label="Disabled social" :disabled="true" />
          <D1InputSocial social-type="telegram" label="Readonly social" :readonly="true" value="fixed_user" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let v=G(e);await W(v.getByText(`[SocialLead]`)).toBeInTheDocument(),await W(v.getByText(`[SocialTrail]`)).toBeInTheDocument(),await W(v.getByText(`Invalid handle`)).toBeInTheDocument();let p=e.querySelectorAll(`input`);await W(p[1]).toBeDisabled(),await W(p[2]).toHaveAttribute(`readonly`)}},Q=[`InputSocial`,`InputSocialTypes`,`InputSocialVModel`,`InputSocialTestIconsStatesAndSlots`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Типы социальных сетей',
  render: () => ({
    components: { D1InputSocial },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputSocial social-type="telegram" label="Telegram" />
          <D1InputSocial social-type="whatsapp" label="WhatsApp" />
          <D1InputSocial social-type="instagram" label="Instagram" />
          <D1InputSocial social-type="vk" label="VK" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByText('Telegram').length).toBeGreaterThanOrEqual(1)
    await expect(canvas.getAllByText('WhatsApp').length).toBeGreaterThanOrEqual(1)
    await expect(canvas.getAllByText('Instagram').length).toBeGreaterThanOrEqual(1)
    await expect(canvas.getAllByText('VK').length).toBeGreaterThanOrEqual(1)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputSocial },
    setup() {
      return {
        value: ref('')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="input-social-vmodel-value">Current value: {{ value }}</span>
            <button type="button" class="wiki-storybook-button" @click="value = 'my_name'">Set text</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button-warning" @click="value = ''">Clear</button>
          </div>
          <D1InputSocial
            v-model:value="value"
            social-type="telegram"
            label="Telegram"
            placeholder="Username"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvasElement.querySelector('input') as HTMLInputElement
    await userEvent.click(canvas.getByRole('button', { name: 'Set text' }))
    await expect(canvas.getByTestId('input-social-vmodel-value')).toHaveTextContent('Current value: my_name')
    await expect(input.value).toContain('@my')
    await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
    await expect(canvas.getByTestId('input-social-vmodel-value')).toHaveTextContent('Current value:')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: socialIcons, валидация, disabled, readonly и слоты',
  render: () => ({
    components: { D1InputSocial },
    setup() {
      return {
        socialIcons: {
          github: 'code'
        },
        val: ref('')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputSocial
            v-model:value="val"
            social-type="github"
            :social-icons="socialIcons"
            label="GitHub"
            helper-message="Enter GitHub handle"
            validation-message="Invalid handle"
          >
            <template #leading><span>[SocialLead]</span></template>
            <template #trailing><span>[SocialTrail]</span></template>
          </D1InputSocial>
          <D1InputSocial social-type="telegram" label="Disabled social" :disabled="true" />
          <D1InputSocial social-type="telegram" label="Readonly social" :readonly="true" value="fixed_user" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('[SocialLead]')).toBeInTheDocument()
    await expect(canvas.getByText('[SocialTrail]')).toBeInTheDocument()
    await expect(canvas.getByText('Invalid handle')).toBeInTheDocument()
    const inputs = canvasElement.querySelectorAll('input')
    await expect(inputs[1]).toBeDisabled()
    await expect(inputs[2]).toHaveAttribute('readonly')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,V as o,Y as r,H as s,v as t};