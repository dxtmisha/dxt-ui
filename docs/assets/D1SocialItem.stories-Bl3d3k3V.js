import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{i,n as c,r as p,t as m}from"./D1SocialItem-BG5Ete0e.js";var h,g,_,v;function y(){return(y=n((()=>{u(),i(),h=[{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`target`,type:`string`},{name:`type`,type:`string`,option:`alipay.baidu.dingtalk.discord.douyin.dzen.facebook.github.gitlab.habr.instagram.line.linkedin.medium.messenger.ok.pinterest.qq.reddit.skype.snapchat.telegram.tiktok.tumblr.twitter.viber.vk.wechat.weibo.whatsapp.x.xiaohongshu.youtube.zalo.zhihu.alipay.baidu.dingtalk.discord.douyin.dzen.facebook.github.gitlab.habr.instagram.line.linkedin.medium.messenger.ok.pinterest.qq.reddit.skype.snapchat.telegram.tiktok.tumblr.twitter.viber.vk.wechat.weibo.whatsapp.x.xiaohongshu.youtube.zalo.zhihu`.split(`.`)},{name:`value`,type:`string`}],g=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],_=[],v={component:`SocialItem`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,t)})))()}var S=r({SocialItem:()=>T,SocialItemHref:()=>D,SocialItemLabel:()=>E,SocialItemTestStates:()=>O,__namedExportsOrder:()=>k,default:()=>w}),C,w,T,E,D,O,k;function A(){return(A=n((()=>{e(),c(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/SocialItem`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1SocialItem:m},setup:()=>({args:n}),template:`
      <D1SocialItem v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-socialItem`);await C(r?.tagName).toBe(`A`),await C(r).toHaveAttribute(`href`,`https://github.com/dxtmisha`)}},E={name:`Видимая подпись`,render:()=>({components:{D1SocialItem:m},template:`
        
        <D1SocialItem type="github" value="dxtmisha" label="GitHub"/>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-socialItem`);await C(r).toHaveTextContent(`GitHub`),await C(r).not.toHaveAttribute(`aria-label`)}},D={name:`Готовая ссылка`,render:()=>({components:{D1SocialItem:m},template:`
        
        <D1SocialItem href="#profile" target="_self" icon="link" label="Profile"/>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-socialItem`);await C(r).toHaveAttribute(`href`,`#profile`),await C(r).toHaveAttribute(`target`,`_self`),await C(r).not.toHaveAttribute(`rel`)}},O={name:`Тест: Только иконка, без адреса и скелетон`,render:()=>({components:{D1SocialItem:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1SocialItem type="github" value="dxtmisha"/>
          <D1SocialItem type="github"/>
          <D1SocialItem type="github" value="dxtmisha" label="GitHub" is-skeleton/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-socialItem`);await C(r[0]).toHaveAttribute(`aria-label`,`GitHub`),await C(r[0]).toHaveAttribute(`rel`,`noopener noreferrer`),await C(r[1]?.tagName).toBe(`SPAN`),await C(r[1]).toHaveAttribute(`role`,`img`),await C(r[2]).toBeInTheDocument()}},k=[`SocialItem`,`SocialItemLabel`,`SocialItemHref`,`SocialItemTestStates`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SocialItem },
    setup: () => ({ args }),
    template: \`
      <D1SocialItem v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-socialItem')
    await expect(link?.tagName).toBe('A')
    await expect(link).toHaveAttribute('href', 'https://github.com/dxtmisha')
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Видимая подпись',
  render: () => ({
    components: { D1SocialItem },
    template: \`
        
        <D1SocialItem type="github" value="dxtmisha" label="GitHub"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-socialItem')
    await expect(link).toHaveTextContent('GitHub')
    await expect(link).not.toHaveAttribute('aria-label')
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Готовая ссылка',
  render: () => ({
    components: { D1SocialItem },
    template: \`
        
        <D1SocialItem href="#profile" target="_self" icon="link" label="Profile"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-socialItem')
    await expect(link).toHaveAttribute('href', '#profile')
    await expect(link).toHaveAttribute('target', '_self')
    await expect(link).not.toHaveAttribute('rel')
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Только иконка, без адреса и скелетон',
  render: () => ({
    components: { D1SocialItem },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1SocialItem type="github" value="dxtmisha"/>
          <D1SocialItem type="github"/>
          <D1SocialItem type="github" value="dxtmisha" label="GitHub" is-skeleton/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-socialItem')
    await expect(items[0]).toHaveAttribute('aria-label', 'GitHub')
    await expect(items[0]).toHaveAttribute('rel', 'noopener noreferrer')
    await expect(items[1]?.tagName).toBe('SPAN')
    await expect(items[1]).toHaveAttribute('role', 'img')
    await expect(items[2]).toBeInTheDocument()
  }
}`,...O.parameters?.docs?.source}}}})))()}export{A as a,E as i,T as n,b as o,D as r,x as s,S as t};