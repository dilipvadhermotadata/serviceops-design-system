import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{Go as r,Wo as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{r(),o(),r(),l=a(i)})),d,f,p,m,h,g,_,v,y,b,x;e((()=>{n(),u(),s(),t(),{fn:d,expect:f,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`App Components/Navigation/Anchor Link`,component:l,argTypes:{label:{control:`text`,description:`Default slot content`},onClick:{action:`click`,description:`Mouse click, Enter or Space`,table:{category:`Events`}},default:{control:!1,table:{category:`Slots`}}},args:{label:`Mark all notifications as read`,onClick:d()},render:e=>({components:{FlotoAnchorLink:l},setup:()=>({args:e}),template:`<FlotoAnchorLink @click="args.onClick">{{ args.label }}</FlotoAnchorLink>`}),parameters:{docs:{description:{component:'A link-styled clickable that is not a navigation: it renders\n`<a role="button" tabindex="0">` and fires `click` on mouse, Enter and Space.\nUse it for inline actions in text ("Show more", "Clear all"). For navigation\nuse `FlotoLink`; for a real button use `MButton`.'}}}},g={},_={name:`With icon`,render:()=>({components:{FlotoAnchorLink:l},template:`
      <FlotoAnchorLink class="inline-flex items-center gap-1"><MIcon name="plus-circle" /> Add another approver</FlotoAnchorLink>`})},v={name:`In text`,render:()=>({components:{FlotoAnchorLink:l},template:`<p style="max-width:420px">3 filters applied to Open Incidents. <FlotoAnchorLink>Clear all</FlotoAnchorLink></p>`})},y={name:`Keyboard and click`,play:async({canvasElement:e,args:t})=>{let n=m(e).getByRole(`button`,{name:/Mark all notifications/});await p.click(n),await f(t.onClick).toHaveBeenCalledTimes(1),n.focus(),await p.keyboard(`{Enter}`),await p.keyboard(` `),await f(t.onClick).toHaveBeenCalledTimes(3)}},b=c(h,`FlotoAnchorLink`),x=[`Playground`,`WithIcon`,`InText`,`KeyboardAndClick`,`AllVariants`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'With icon',
  render: () => ({
    components: { FlotoAnchorLink },
    template: \`
      <FlotoAnchorLink class="inline-flex items-center gap-1"><MIcon name="plus-circle" /> Add another approver</FlotoAnchorLink>\`,
  }),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'In text',
  render: () => ({
    components: { FlotoAnchorLink },
    template: \`<p style="max-width:420px">3 filters applied to Open Incidents. <FlotoAnchorLink>Clear all</FlotoAnchorLink></p>\`,
  }),
}`,...v.parameters?.docs?.source},description:{story:`Inline in body text.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Keyboard and click',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('button', { name: /Mark all notifications/ })
    await userEvent.click(link)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
    link.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledTimes(3)
  },
}`,...y.parameters?.docs?.source},description:{story:"Click, Enter and Space all fire `click`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoAnchorLink')`,...b.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...b.parameters?.docs?.description}}}}))();export{b as AllVariants,v as InText,y as KeyboardAndClick,g as Playground,_ as WithIcon,x as __namedExportsOrder,h as default};