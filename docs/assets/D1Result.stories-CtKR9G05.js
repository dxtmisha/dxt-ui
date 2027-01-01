import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as f,O,V,Vn as p,Yn as y,b,dr as c,fr as l,i as ee,mt as u,or as d,rr as te,vi as ne,yi as re,yn as ie}from"./iframe-BzIxgMt0.js";import{n as ae}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n,t as oe}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{a,i}from"./actions-C-3t2u6F.js";import{n as h,t as g}from"./SkeletonInclude-Dwxu1AHn-BwOaGxyF.js";import{n as _,t as v}from"./LabelInclude-DVJTFCyu-DsI1riCO.js";import{o,s}from"./icon-Dha1q35v.js";import{a as x,i as S}from"./image-Cqdab5jB.js";import{n as C,t as w}from"./DescriptionInclude-Blo8ql52-C5y4gYZn.js";import{n as se,t as ce}from"./Image-s1mfuDyN.js";import{d as le,f as ue,n as de,o as et,s as tt,t as nt}from"./wiki-B-HQl-Q9.js";import{n as rt,t as it}from"./Actions-D8v0WrvJ.js";import{n as at,t as T}from"./Icon-ByrO870f.js";import{n as ot,t as st}from"./D1Skeleton-CPlE4ah8.js";var E,D,r;function k(){return(k=W((()=>{p(),b(),oe(),w(),_(),a(),s(),S(),h(),E=class extends ee{constructorItems={actions:{item:i,canCreate:()=>i.is(this.props),parameters:()=>[()=>this.getActionsProps(),this.naming,this.components,()=>({align:i.isSecondary(this.props)?`right`:`center`}),void 0,this.emits]},description:C.getConstrItem(this.props,this.naming,this.slots,()=>this.callInstance(`skeleton`,e=>e)),icon:{item:o,canCreate:()=>!this.hasImage()&&f(this.getStatusIcon()),parameters:()=>[()=>({icon:this.getStatusIcon(),iconAttrs:this.props.isSkeleton?l(this.props.iconAttrs??{},{class:this.getSkeletonClass(`classBackground`)}):this.props.iconAttrs,iconDir:this.props.iconDir,iconHide:this.props.iconHide,iconPalette:this.props.iconPalette,iconTurn:this.props.iconTurn,selected:this.props.selected}),this.naming,this.components]},image:{item:x,canCreate:()=>x.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits]},label:{item:v,canCreate:()=>v.is(this.props,this.getLabelSlots()),parameters:()=>[this.props,this.naming,void 0,this.slots,void 0,void 0,!0,()=>this.callInstance(`skeleton`,e=>e)]},skeleton:g.getConstrItem(this.props,this.naming,[`classText`])};get aria(){let e=(this.props.status??`info`)===`error`,t=this.callInstance(`label`,e=>e.is?e.id:void 0),f=this.callInstance(`description`,e=>e.is?e.id:void 0);return{...n.role(e?`alert`:`status`),...n.live(e?`assertive`:`polite`),...n.atomic(!0),...n.labelledby(t),...n.describedby(f)}}get binds(){return{...this.aria}}get classes(){return this.props.bordered?this.getSkeletonClass(`classBorder`):{}}hasImage(){return x.is(this.props)||u(this.slots?.image)}getSkeletonClass(e){return this.callInstance(`skeleton`,t=>this.props.isSkeleton?{[t.classesSkeleton[e]]:!0}:{},{})}getStatusIcon(){if(f(this.props.icon))return this.props.icon;switch(this.props.status??`info`){case`success`:return this.props.iconSuccess;case`error`:return this.props.iconError;case`warning`:return this.props.iconWarning;case`empty`:return this.props.iconEmpty;default:return this.props.iconInfo}}getActionsProps(){return this.props.isSkeleton?{actionsList:this.props.actionsList,actionsSecondary:this.props.actionsSecondary,actionsHide:this.props.actionsHide,actionsAttrs:{...this.props.actionsAttrs,buttonAttrs:{...this.props.actionsAttrs?.buttonAttrs,isSkeleton:!0},buttonSecondaryAttrs:{...this.props.actionsAttrs?.buttonSecondaryAttrs,isSkeleton:!0}}}:this.props}getLabelSlots(){return u(this.slots?.label)?{label:this.slots.label}:void 0}},D=class extends O{item;constructor(e,t,f,O=E){super(e,t,f),this.item=this.createLogic(O)}renderActions=()=>u(this.slots?.actions)?[d(`div`,this.getKeyClass(`actions`),this.initSlot(`actions`))]:this.item.callInstanceArray(`actions`,e=>e.render());renderExtra=()=>u(this.slots?.default)?[d(`div`,this.getKeyClass(`extra`),this.initSlot(`default`))]:[];renderHeader=()=>{let e=[...this.item.callInstanceArray(`label`,e=>e.render())],t=u(this.slots?.subtitle);if(t||ie(this.props.subtitle)){let f=[this.classes?.value.subtitle,this.item.getSkeletonClass(`classTextVariant`)];e.push(d(`div`,{key:`subtitle`,class:f},t?this.initSlot(`subtitle`):String(this.props.subtitle)))}return e.length===0?[]:[d(`div`,this.getKeyClass(`header`),e)]};renderMedia=()=>{let e=[];if(u(this.slots?.image))e.push(d(`div`,{key:`image`,class:[this.classes?.value.image,this.item.getSkeletonClass(`classBackground`)]},this.initSlot(`image`)));else if(this.item.hasImage()){let t=this.item.callInstanceArray(`image`,e=>e.render());t.length>0&&e.push(d(`div`,{key:`image`,class:[this.classes?.value.image,this.item.getSkeletonClass(`classBackground`)]},t))}else if(u(this.slots?.icon))e.push(d(`div`,{key:`icon`,class:[this.classes?.value.icon,this.item.getSkeletonClass(`classBackground`)],...n.hidden()},this.initSlot(`icon`)));else{let e=this.item.callInstanceArray(`icon`,e=>e.renderIcon());if(e.length>0){let t=this.item.callInstanceBoolean(`icon`,e=>!!e.iconBind.dynamic);return[d(`div`,{...this.getKeyClass(`media`),...t?{}:n.hidden()},e)]}}return e.length===0?[]:[d(`div`,this.getKeyClass(`media`),e)]};initClasses(){return{main:this.item.classes,media:this.naming.getSubClass(`media`),icon:this.naming.getSubClass(`icon`),image:this.naming.getSubClass(`image`),header:this.naming.getSubClass(`header`),label:this.naming.getSubClass(`label`),subtitle:this.naming.getSubClass(`subtitle`),description:this.naming.getSubClass(`description`),extra:this.naming.getSubClass(`extra`),actions:this.naming.getSubClass(`actions`)}}initRender(){let e=[...this.renderMedia(),...this.renderHeader(),...this.item.callInstanceArray(`description`,e=>e.render()),...this.renderExtra(),...this.renderActions()];return d(`div`,l(this.getAttrs(),this.item.binds,this.getRootBindings()),e)}},r={iconSuccess:`check_circle`,iconError:`error`,iconWarning:`warning`,iconInfo:`info`,iconEmpty:`inbox`,status:`info`}})))()}var A,j;function M(){return(M=W((()=>{k(),A={status:[`success`,`error`,`warning`,`info`,`empty`],size:[`sm`,`md`,`lg`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},j={...r,status:`info`,size:`md`}})))()}var N;function P(){return(P=W((()=>{p(),b(),k(),rt(),at(),se(),M(),N=te({name:`D1Result`,inheritAttrs:!1,__name:`D1Result`,props:c({actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},description:{},descriptionId:{},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},image:{},imageAttrs:{},label:{},labelId:{},isSkeleton:{type:Boolean},subtitle:{},iconSuccess:{},iconError:{},iconWarning:{},iconInfo:{},iconEmpty:{},status:{},compact:{type:Boolean},bordered:{type:Boolean},size:{},palette:{}},j),emits:[`actions`,`actionsLite`,`actionsTo`,`load`],setup(e,{expose:t,emit:f}){let O=e,p=y(()=>({main:{"d1-result":!0,[`d1-result--status--${O.status}`]:V(A.status,O.status),"d1-result--compact":O.compact,"d1-result--bordered":O.bordered,[`d1-result--size--${O.size}`]:V(A.size,O.size),[`d1-palette d1-palette--${O.palette}`]:V(A.palette,O.palette)}})),b=y(()=>({})),c=new D(`d1.result`,O,{emits:f,classes:p,styles:b,components:{actions:it,icon:T,image:ce},compMod:{actions:{paddingByIndent:!1}}}),l=c.render();return t(c.expose()),l}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function m(){return(m=W((()=>{nt(),M(),L=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`bordered`,type:`boolean`},{name:`compact`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconEmpty`,type:`IconValue<IconProps>`},{name:`iconError`,type:`IconValue<IconProps>`},{name:`iconHide`,type:`boolean`},{name:`iconInfo`,type:`IconValue<IconProps>`},{name:`iconPalette`,type:`boolean`},{name:`iconSuccess`,type:`IconValue<IconProps>`},{name:`iconTurn`,type:`boolean`},{name:`iconWarning`,type:`IconValue<IconProps>`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`status`,type:`string`,option:[`success`,`error`,`warning`,`info`,`empty`]},{name:`subtitle`,type:`NumberOrString`}],R=[{name:`actions`,description:`Custom actions slot / Пользовательский слот кнопок действий`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Extra summary content slot rendered below description / Слот дополнительного содержимого под описанием`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`icon`,description:`Custom icon slot / Пользовательский слот иконки`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`image`,description:`Custom image slot / Пользовательский слот изображения`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`subtitle`,description:`Custom subtitle slot / Пользовательский слот подзаголовка`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],z=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],B={component:`Result`,props:L,slots:R,events:z,defaults:j,wikiDesign:de}})))()}var H;function U(){return(U=W((()=>{ue(),et(),m(),H=new le(B.component,B.props,B.defaults,B.wikiDesign,tt,ae)})))()}var t=e({Result:()=>J,ResultMediaAndExtra:()=>X,ResultStatuses:()=>Y,ResultTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{ne(),I(),U(),ot(),re(),{expect:G,within:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Result`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1Result:F},setup:()=>({args:e}),template:`
      <D1Result
      v-bind="args"
      label="Order confirmed"
      subtitle="Order #2026-4812"
      description="Confirmation has been sent to your email."
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-result`);await G(t).toBeInTheDocument(),await G(t).toHaveAttribute(`role`,`status`),await G(t).toHaveTextContent(`Order confirmed`)}},Y={name:`Семантические статусы (success, error, warning, info, empty)`,render:()=>({components:{D1Result:F},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-success">
            <D1Result status="success" label="Payment received" description="Order #4812 is being prepared." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-error">
            <D1Result status="error" label="Payment failed" description="Your card was declined." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-warning">
            <D1Result status="warning" label="Low stock" description="Only 1 item remains." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-info">
            <D1Result status="info" label="Scheduled delivery" description="Courier arrives tomorrow." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-empty">
            <D1Result status="empty" label="Cart is empty" description="Add fresh groceries to start." />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`status-success`).querySelector(`.d1-result`)).toHaveAttribute(`role`,`status`),await G(t.getByTestId(`status-error`).querySelector(`.d1-result`)).toHaveAttribute(`role`,`alert`),await G(t.getByTestId(`status-warning`).querySelector(`.d1-result`)).toHaveClass(`d1-result--status--warning`),await G(t.getByTestId(`status-info`).querySelector(`.d1-result`)).toHaveClass(`d1-result--status--info`),await G(t.getByTestId(`status-empty`).querySelector(`.d1-result`)).toHaveClass(`d1-result--status--empty`)}},X={name:`Подзаголовок, дополнительное содержимое, действия и режимы`,render:()=>({components:{D1Result:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Result
            status="success"
            bordered
            compact
            label="Order placed"
            subtitle="Order #2026-4812"
            description="Estimated delivery tomorrow between 10:00 and 14:00."
            data-testid="bordered-result"
          >
            <template #default>
              <div class="wiki-storybook-card">Total paid: $47.40</div>
            </template>
            <template #actions>
              <button class="wiki-storybook-button">Track order</button>
            </template>
          </D1Result>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e).getByTestId(`bordered-result`);await G(t).toHaveClass(`d1-result--bordered`),await G(t).toHaveClass(`d1-result--compact`),await G(t).toHaveTextContent(`Order #2026-4812`),await G(t).toHaveTextContent(`Total paid: $47.40`),await G(t).toHaveTextContent(`Track order`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Result:F,D1Skeleton:st},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Result is-skeleton status="info" label="Loading order" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Result status="success" label="Ready" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await G(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`Result`,`ResultStatuses`,`ResultMediaAndExtra`,`ResultTestSkeleton`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Result },
    setup: () => ({ args }),
    template: \`
      <D1Result
      v-bind="args"
      label="Order confirmed"
      subtitle="Order #2026-4812"
      description="Confirmation has been sent to your email."
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-result')
    await expect(root).toBeInTheDocument()
    await expect(root).toHaveAttribute('role', 'status')
    await expect(root).toHaveTextContent('Order confirmed')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Семантические статусы (success, error, warning, info, empty)',
  render: () => ({
    components: { D1Result },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-success">
            <D1Result status="success" label="Payment received" description="Order #4812 is being prepared." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-error">
            <D1Result status="error" label="Payment failed" description="Your card was declined." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-warning">
            <D1Result status="warning" label="Low stock" description="Only 1 item remains." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-info">
            <D1Result status="info" label="Scheduled delivery" description="Courier arrives tomorrow." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-empty">
            <D1Result status="empty" label="Cart is empty" description="Add fresh groceries to start." />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('status-success').querySelector('.d1-result')).toHaveAttribute('role', 'status')
    await expect(canvas.getByTestId('status-error').querySelector('.d1-result')).toHaveAttribute('role', 'alert')
    await expect(canvas.getByTestId('status-warning').querySelector('.d1-result')).toHaveClass('d1-result--status--warning')
    await expect(canvas.getByTestId('status-info').querySelector('.d1-result')).toHaveClass('d1-result--status--info')
    await expect(canvas.getByTestId('status-empty').querySelector('.d1-result')).toHaveClass('d1-result--status--empty')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Подзаголовок, дополнительное содержимое, действия и режимы',
  render: () => ({
    components: { D1Result },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Result
            status="success"
            bordered
            compact
            label="Order placed"
            subtitle="Order #2026-4812"
            description="Estimated delivery tomorrow between 10:00 and 14:00."
            data-testid="bordered-result"
          >
            <template #default>
              <div class="wiki-storybook-card">Total paid: $47.40</div>
            </template>
            <template #actions>
              <button class="wiki-storybook-button">Track order</button>
            </template>
          </D1Result>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('bordered-result')
    await expect(root).toHaveClass('d1-result--bordered')
    await expect(root).toHaveClass('d1-result--compact')
    await expect(root).toHaveTextContent('Order #2026-4812')
    await expect(root).toHaveTextContent('Total paid: $47.40')
    await expect(root).toHaveTextContent('Track order')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Result, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Result is-skeleton status="info" label="Loading order" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Result status="success" label="Ready" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,J as n,H as o,X as r,U as s,t};