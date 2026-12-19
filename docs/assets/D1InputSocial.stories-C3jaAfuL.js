import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Rn as r,Tn as i,cn as a,f as o,gn as s,ln as c,mn as l,vn as ee,vr as te,y as ne,yr as re}from"./iframe-DVSrIVEG.js";import{t as ie}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as ae,f as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{a as h,c as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./FieldValueInclude-S8eTHCVt-BOQ75YtJ.js";import{n as C,t as w}from"./FieldElementInclude-B-epH1KH-DDe2n_yu.js";import{a as oe,o as se}from"./D1Field-B9ghvgfh.js";import{a as ce,o as le}from"./D1Mask-CbeU2SIc.js";import{i as ue,n as de,r as et,t as tt}from"./Mask-VMms81m_.js";import{n as T,t as E}from"./Field-B-Qb7KEv.js";var D,O,k;function A(){return(A=e((()=>{l(),c(),o(),x(),C(),oe(),le(),et(),D=class extends ne{constructorItems={attributes:{item:v,parameters:()=>[this.props]},change:{item:b,parameters:()=>[this.props]},code:{item:_,parameters:()=>[this.props]},elementItem:{item:w,parameters:()=>[this.props,this.element]},event:{item:h,parameters:()=>[this.props,()=>this.i(`change`),()=>this.i(`value`),()=>this.i(`validation`),this.emits,()=>this.callInstance(`form`,e=>e)]},field:{item:se,parameters:()=>[this.props,this.naming,this.components,void 0,void 0,()=>this.i(`value`),()=>this.i(`event`)]},form:{item:g,canCreate:()=>g.is(this.props),parameters:()=>[this.props,()=>this.i(`value`),()=>this.i(`validation`)]},mask:{item:ce,parameters:()=>[()=>this.bindsMask,this.naming,this.components,void 0,void 0,()=>this.i(`value`),`-`]},validation:{item:S,parameters:()=>[this.props,()=>this.i(`attributes`),()=>this.i(`value`),()=>this.i(`change`),()=>this.i(`code`),void 0,this.isMounted]},value:{item:y,parameters:()=>[this.props,()=>this.i(`elementItem`)]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e),this.i(`mask`)}data=s(()=>this.props.socialType&&a.get(this.props.socialType)||void 0);get label(){return this.data.value?.name}get prefix(){return this.data.value?.prefix}get suffix(){return this.data.value?.suffix}get icon(){let e=this.props.socialIcons;return this.props.socialType&&e?.[this.props.socialType]?e[this.props.socialType]:this.data.value?.icon}get binds(){let e=this.i(`event`);return n(this.i(`attributes`).listForInput,{value:this.i(`value`).item.value,onFocus:e.onFocus,onBlur:e.onBlur,onInput:e.onInput,onChange:e.onChange})}get bindsMask(){return{...this.props,mask:this.data.value?.mask,maskVisible:!1}}},O=class extends ue{item;constructor(e,t,n,r=D){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose()}}initClasses(){return{main:{}}}getFieldExtra(){return{icon:this.item.icon,label:this.item.label,prefix:this.item.prefix,suffix:this.item.suffix}}},k={type:`text`,autocomplete:`off`,maskVisible:!0}})))()}var j;function M(){return(M=e((()=>{A(),j={...k}})))()}var N;function P(){return(P=e((()=>{l(),A(),de(),T(),M(),N=ee({name:`D1InputSocial`,inheritAttrs:!1,__name:`D1InputSocial`,props:i({modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},name:{},value:{},mask:{},maskVisible:{type:Boolean},maskNone:{type:Boolean},currency:{},currencyHide:{type:Boolean},fraction:{type:[String,Boolean,Number]},maskAttrs:{},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},caption:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterShow:{type:Boolean},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},readonly:{type:Boolean},href:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},placeholder:{},type:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},inputAttrs:{},autocomplete:{},socialType:{},socialIcons:{}},j),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=s(()=>({main:{"d1-inputSocial":!0}})),o=s(()=>({})),c=new O(`d1.inputSocial`,i,{emits:r,classes:a,styles:o,components:{mask:tt,field:E}}),l=c.render();return t(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{m(),M(),L=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`autocomplete`,type:`string`},{name:`autofocus`,type:`boolean`},{name:`cancel`,type:`string`,option:[`auto`,`always`,`none`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`currency`,type:`string`},{name:`currencyHide`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`fraction`,type:`MaskFractionItem`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`mask`,type:`string | ConstrBind<MaskProps>`},{name:`maskAttrs`,type:`ConstrBind<MaskProps>`},{name:`maskNone`,type:`boolean`},{name:`maskVisible`,type:`boolean`},{name:`modelValue`,type:`string`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`((value: string) => void)`},{name:`onUpdate:value`,type:`((value: string) => void)`},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`socialIcons`,type:`Partial<Record<InputSocialTypeValue, string>>`},{name:`socialType`,type:`string`,option:`alipay.baidu.dingtalk.discord.douyin.dzen.facebook.github.gitlab.habr.instagram.line.linkedin.medium.messenger.ok.pinterest.qq.reddit.skype.snapchat.telegram.tiktok.tumblr.twitter.viber.vk.wechat.weibo.whatsapp.x.xiaohongshu.youtube.zalo.zhihu.alipay.baidu.dingtalk.discord.douyin.dzen.facebook.github.gitlab.habr.instagram.line.linkedin.medium.messenger.ok.pinterest.qq.reddit.skype.snapchat.telegram.tiktok.tumblr.twitter.viber.vk.wechat.weibo.whatsapp.x.xiaohongshu.youtube.zalo.zhihu`.split(`.`)},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`textCancel`,type:`TextValue`},{name:`type`,type:`string`,option:[`number`,`text`,`search`,`number-format`,`currency`,`email`,`password`,`datetime`,`date`,`year-month`,`time`,`hour-minute`,`tel`,`url`,`checkbox`,`radio`]},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],R=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],z=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],B={component:`InputSocial`,props:L,slots:R,events:z,defaults:j,wikiDesign:d}})))()}var H;function U(){return(U=e((()=>{u(),f(),V(),H=new ae(B.component,B.props,B.defaults,B.wikiDesign,p,ie)})))()}var nt=t({InputSocial:()=>J,InputSocialTestIconsStatesAndSlots:()=>Z,InputSocialTypes:()=>Y,InputSocialVModel:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),I(),U(),l(),re(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/InputSocial`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={},Y={name:`Типы социальных сетей`,render:()=>({components:{D1InputSocial:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputSocial social-type="telegram" label="Telegram" />
          <D1InputSocial social-type="whatsapp" label="WhatsApp" />
          <D1InputSocial social-type="instagram" label="Instagram" />
          <D1InputSocial social-type="vk" label="VK" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getAllByText(`Telegram`).length).toBeGreaterThanOrEqual(1),await W(t.getAllByText(`WhatsApp`).length).toBeGreaterThanOrEqual(1),await W(t.getAllByText(`Instagram`).length).toBeGreaterThanOrEqual(1),await W(t.getAllByText(`VK`).length).toBeGreaterThanOrEqual(1)}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputSocial:F},setup(){return{value:r(``)}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=G(e),n=e.querySelector(`input`);await K.click(t.getByRole(`button`,{name:`Set text`})),await W(t.getByTestId(`input-social-vmodel-value`)).toHaveTextContent(`Current value: my_name`),await W(n.value).toContain(`@my`),await K.click(t.getByRole(`button`,{name:`Clear`})),await W(t.getByTestId(`input-social-vmodel-value`)).toHaveTextContent(`Current value:`)}},Z={name:`Тест: socialIcons, валидация, disabled, readonly и слоты`,render:()=>({components:{D1InputSocial:F},setup(){return{socialIcons:{github:`code`},val:r(``)}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByText(`[SocialLead]`)).toBeInTheDocument(),await W(t.getByText(`[SocialTrail]`)).toBeInTheDocument(),await W(t.getByText(`Invalid handle`)).toBeInTheDocument();let n=e.querySelectorAll(`input`);await W(n[1]).toBeDisabled(),await W(n[2]).toHaveAttribute(`readonly`)}},Q=[`InputSocial`,`InputSocialTypes`,`InputSocialVModel`,`InputSocialTestIconsStatesAndSlots`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,H as o,Y as r,U as s,nt as t};