import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{V,Vn as u,Yn as i,b,dr as _,rr as v,vi as c,yi as l}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as m,r as h,t as p}from"./navigationPanel-Jgjr8uBK.js";import{d,f,n as g,o,s,t as y}from"./wiki-DYkaeY2K.js";import{n as a,t as x}from"./MotionAxis-BbZbvpqq.js";import{n as S,t as C}from"./D1MotionFade-s_9rimqz.js";import{n as w,t as T}from"./D1NavigationList-Cn4Gl7rQ.js";import{n as E,t as D}from"./D1NavigationRail-B7jyodNa.js";var O;function k(){return(k=n((()=>{S(),O=C})))()}var A;function j(){return(j=n((()=>{w(),A=T})))()}var M;function N(){return(N=n((()=>{E(),M=D})))()}var P,F;function I(){return(I=n((()=>{m(),P={adaptive:[`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},F={...h}})))()}var L;function R(){return(R=n((()=>{u(),b(),m(),a(),k(),j(),N(),I(),L=v({name:`D1NavigationPanel`,inheritAttrs:!1,__name:`D1NavigationPanel`,props:_({navigationListAttrs:{},navigationRailAttrs:{},motionAxisAttrs:{},motionFadeAttrs:{},textNavigation:{type:[String,Function]},modelCompact:{type:Boolean},"onUpdate:compact":{type:[Function,Array]},"onUpdate:modelCompact":{type:[Function,Array]},modelMenu:{},"onUpdate:menu":{type:[Function,Array]},"onUpdate:modelMenu":{type:[Function,Array]},menu:{},selected:{type:[Number,String,Boolean,Array]},disabled:{type:Boolean},listTop:{},listBottom:{},listTopCompact:{},listBottomCompact:{},keyLabel:{},keyValue:{},tag:{},compact:{type:Boolean},adaptive:{}},F),emits:[`click`,`clickLite`,`clickTo`,`update:compact`,`update:modelCompact`,`update:menu`,`update:modelMenu`],setup(n,{expose:r,emit:u}){let b=n,_=i(()=>({main:{"d1-navigationPanel":!0,[`d1-navigationPanel--adaptive--${b.adaptive}`]:V(P.adaptive,b.adaptive)}})),v=i(()=>({})),c=new p(`d1.navigationPanel`,b,{emits:u,classes:_,styles:v,components:{motionAxis:x,motionFade:O,navigationList:A,navigationRail:M}}),l=c.render();return r(c.expose()),l}})})))()}var z;function B(){return(B=n((()=>{R(),z=L})))()}var e,H,U,W;function G(){return(G=n((()=>{y(),I(),e=[{name:`adaptive`,type:`string`,option:[`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`compact`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`listBottom`,type:`NavigationPanelListRecord<NavigationItemProps>`},{name:`listBottomCompact`,type:`NavigationPanelListRecord<NavigationItemProps>`},{name:`listTop`,type:`NavigationPanelListRecord<NavigationItemProps>`},{name:`listTopCompact`,type:`NavigationPanelListRecord<NavigationItemProps>`},{name:`menu`,type:`string`},{name:`modelCompact`,type:`boolean`},{name:`modelMenu`,type:`string`},{name:`motionAxisAttrs`,type:`ConstrBind<MotionAxisProps>`},{name:`motionFadeAttrs`,type:`ConstrBind<MotionFadeProps>`},{name:`navigationListAttrs`,type:`ConstrBind<NavigationListProps>`},{name:`navigationRailAttrs`,type:`ConstrBind<NavigationRailProps>`},{name:`onUpdate:compact`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:menu`,type:`ModelUpdateHandler<string > | undefined`},{name:`onUpdate:modelCompact`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:modelMenu`,type:`ModelUpdateHandler<string > | undefined`},{name:`selected`,type:`ListSelectedList`},{name:`tag`,type:`string`,option:[`nav`,`div`,`aside`]},{name:`textNavigation`,type:`TextValue`}],H=[{name:`footer`,description:`Content below the menu lists / Содержимое под списками меню`,properties:[{name:`props`,type:`(NavigationPanelSlotProps) | undefined`}]},{name:`header`,description:`Content above the menu lists / Содержимое над списками меню`,properties:[{name:`props`,type:`(NavigationPanelSlotProps) | undefined`}]}],U=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:compact`,description:`Update compact event/ Событие обновления компактности`,properties:[{name:`value`,type:`boolean`}]},{name:`update:menu`,description:`Update menu event/ Событие обновления меню`,properties:[{name:`value`,type:`string | undefined`}]},{name:`update:modelCompact`,description:`Update model compact event/ Событие обновления компактности модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:modelMenu`,description:`Update model menu event/ Событие обновления меню модели`,properties:[{name:`value`,type:`string | undefined`}]}],W={component:`NavigationPanel`,props:e,slots:H,events:U,defaults:F,wikiDesign:g}})))()}var K;function q(){return(q=n((()=>{f(),o(),G(),K=new d(W.component,W.props,W.defaults,W.wikiDesign,s,t)})))()}var J=r({NavigationPanel:()=>Z,__namedExportsOrder:()=>Q,default:()=>X}),Y,X,Z,Q;function $(){return($=n((()=>{c(),B(),q(),l(),{expect:Y}=__STORYBOOK_MODULE_TEST__,X={title:`Ui/NavigationPanel`,component:z,parameters:{design:`d1`,docs:{description:{component:K.getDescription()}}},argTypes:K.getWiki(),args:K.getValues()},Z={render:n=>({components:{D1NavigationPanel:z},setup:()=>({args:n}),template:`
      <div style="height: 480px;">
      <D1NavigationPanel
        v-bind="args"
        :list-top="args.listTop ?? [
          { label: 'Home', value: 'home', icon: 'home' },
          { label: 'Messages', value: 'messages', icon: 'mail' },
          { label: 'Favorites', value: 'favorites', icon: 'favorite' },
          { label: 'Documents', value: 'documents', icon: 'description' }
        ]"
        :list-bottom="args.listBottom ?? [
          { label: 'Settings', value: 'settings', icon: 'settings' },
          { label: 'Help', value: 'help', icon: 'help' }
        ]"
        :selected="args.selected ?? 'home'"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-navigationPanel`);await Y(r).toBeInTheDocument(),await Y(r).toHaveTextContent(`Home`),await Y(r).toHaveTextContent(`Settings`)}},Q=[`NavigationPanel`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NavigationPanel },
    setup: () => ({ args }),
    template: \`
      <div style="height: 480px;">
      <D1NavigationPanel
        v-bind="args"
        :list-top="args.listTop ?? [
          { label: 'Home', value: 'home', icon: 'home' },
          { label: 'Messages', value: 'messages', icon: 'mail' },
          { label: 'Favorites', value: 'favorites', icon: 'favorite' },
          { label: 'Documents', value: 'documents', icon: 'description' }
        ]"
        :list-bottom="args.listBottom ?? [
          { label: 'Settings', value: 'settings', icon: 'settings' },
          { label: 'Help', value: 'help', icon: 'help' }
        ]"
        :selected="args.selected ?? 'home'"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const panel = canvasElement.querySelector('.d1-navigationPanel')
    await expect(panel).toBeInTheDocument()
    await expect(panel).toHaveTextContent('Home')
    await expect(panel).toHaveTextContent('Settings')
  }
  // :story-main [!] System label / Системная метка
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,K as i,Z as n,$ as r,J as t};