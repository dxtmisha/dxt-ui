import{n as Y,r}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as C,Er as e,Gr as i,Qn as a,S,Vn as s,Vr as c,Wt as l,Xn as u,Yn as ee,Zn as d,b,bi as te,dn as ne,dr as re,gr as p,it as h,j as ie,m,nr as g,rr as _,yi as ae,yr as oe,zt as v}from"./iframe-DcaNqZNv.js";import{B as se,G as ce,U,V,W,i as le,n as ue,r as de,t as et,z}from"./cmsComponentList-MvE_g45q.js";import{n,t as tt}from"./translate-en-BIDVasFo.js";import{n as nt,t as rt}from"./CmsAuthorization-BPdg9RF0.js";import{n as it,t as at}from"./CmsAuthorizationBackgroundImage-BtJfnqDL.js";var w;function T(){return(T=Y((()=>{w={}})))()}var E,D,O;function k(){return(k=Y((()=>{s(),b(),v(),U(),nt(),it(),T(),ce(),E={key:0,class:`cms-authorization-page__title`},D={key:1,class:`cms-authorization-page__copyright`},O=_({name:`CmsAuthorizationPage`,__name:`CmsAuthorizationPage`,props:re({mode:{}},w),emits:[`update:mode`,`password-reset-success`],setup(r,{emit:t}){let S=t,s=h.get(W.title,V[W.title]),l=h.get(W.footer,V[W.footer]);return(t,u)=>(p(),d(c(m),{name:`page-main`,class:`cms-authorization-page`},{default:e(()=>[g(at),g(c(m),{name:`section`,class:`cms-authorization-page__content`},{default:e(()=>[g(c(m),{name:`surface-card`,class:`cms-authorization-page__card`},{default:e(()=>[g(rt,{mode:r.mode,"onUpdate:mode":u[0]||=r=>S(`update:mode`,r),onPasswordResetSuccess:u[1]||=r=>S(`password-reset-success`)},null,8,[`mode`])]),_:1})]),_:1}),c(s)||c(l)?(p(),d(c(m),{key:0,name:`footer`,class:`cms-authorization-page__footer`},{default:e(()=>[g(c(m),{name:`plate-inverse`,class:`cms-authorization-page__bar`},{default:e(()=>[c(s)?(p(),C(`div`,E,i(c(s)),1)):a(``,!0),c(l)?(p(),C(`div`,D,i(c(l)),1)):a(``,!0)]),_:1})]),_:1})):a(``,!0)]),_:1}))}})})))()}var A;function j(){return(j=Y((()=>{k(),A=O})))()}var M,N,ot;function P(){return(P=Y((()=>{s(),b(),M={class:`cms-layout-default`},N={class:`cms-layout-default__main`},ot=_({name:`CmsLayoutDefault`,__name:`CmsLayoutDefault`,setup(r){return(r,t)=>(p(),C(`div`,M,[g(c(m),{name:`navigation`,class:`cms-layout-default__navigation`}),u(`div`,N,[oe(r.$slots,`default`)])]))}})})))()}var F;function I(){return(I=Y((()=>{P(),F=ot})))()}var L,R,o,B;function f(){return(f=Y((()=>{s(),b(),v(),z(),U(),le(),I(),ce(),L={class:`cms-page`},R={class:`cms-page__header`},o={class:`cms-page__content`},B=_({name:`CmsPage`,__name:`CmsPage`,setup(r){let{userItem:t}=se(),C=ie([`cms-auth-already_authenticated`]),i=h.get(W.title,V[W.title]),S=ee(()=>t.value.getFullName()||t.value.getEmail()||``);return(r,t)=>(p(),d(F,null,{default:e(()=>[u(`main`,L,[u(`header`,R,[c(i)?(p(),d(c(m),{key:0,name:`header`,class:`cms-page__title`,props:{label:c(i)}},null,8,[`props`])):a(``,!0),g(de,{class:`cms-page__theme`})]),u(`section`,o,[g(c(m),{name:`surface-card`,class:`cms-page__card`},{default:e(()=>[g(c(m),{name:`alert-success`,class:`cms-page__status`,props:{label:c(C)[`cms-auth-already_authenticated`],description:S.value}},null,8,[`props`])]),_:1})])])]),_:1}))}})})))()}var H;function y(){return(y=Y((()=>{f(),H=B})))()}var x,G;function K(){return(K=Y((()=>{s(),z(),j(),y(),x={class:`cms-app`},G=_({name:`CmsApp`,__name:`CmsApp`,setup(r){let{isUserAuthenticated:t,userLoading:e,initUser:i}=se();return i(),(r,i)=>(p(),C(`div`,x,[c(t)?oe(r.$slots,`default`,{},()=>[g(H)],void 0,0):c(e)?a(``,!0):(p(),d(A,{key:1}))]))}})})))()}var q;function J(){return(J=Y((()=>{K(),q=G})))()}var t=r({Component:()=>Z,TestUnauthenticatedView:()=>Q,__namedExportsOrder:()=>ut,default:()=>lt}),X,st,ct,lt,Z,Q,ut;function $(){return($=Y((()=>{ae(),b(),v(),U(),ue(),tt(),J(),te(),{expect:X,waitFor:st,within:ct}=__STORYBOOK_MODULE_TEST__,S.addList(et),ne.addSyncByLocation({[l]:n}),lt={title:`@dxtmisha (components)/cms/CmsApp - Master CMS entry point`,component:q,argTypes:{}},Z={render:r=>({components:{CmsApp:q},setup(){return{args:r}},template:`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp v-bind="args" />
    </div>`}),play:async({canvasElement:r})=>{let t=r.querySelector(`.cms-app`);await X(t).not.toBeNull()}},Q={name:`Test: Renders authorization page when unauthenticated`,render:()=>({components:{CmsApp:q},template:`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp />
    </div>`}),play:async({canvasElement:r})=>{let t=ct(r);await st(async()=>{await X(r.querySelector(`.cms-app`)).not.toBeNull(),await X(r.querySelector(`.cms-authorization-page`)).not.toBeNull(),await X(t.getByText(`CMS`)).toBeInTheDocument(),await X(t.getByText(n[`cms-auth-title`])).toBeInTheDocument()})}},ut=[`Component`,`TestUnauthenticatedView`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { CmsApp },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp v-bind="args" />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.cms-app')
    await expect(root).not.toBeNull()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Test: Renders authorization page when unauthenticated',
  render: () => ({
    components: { CmsApp },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await waitFor(async () => {
      await expect(canvasElement.querySelector('.cms-app')).not.toBeNull()
      await expect(canvasElement.querySelector('.cms-authorization-page')).not.toBeNull()
      await expect(canvas.getByText(CMS_DEFAULT_TITLE)).toBeInTheDocument()
      await expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()
    })
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{Z as n,$ as r,t};