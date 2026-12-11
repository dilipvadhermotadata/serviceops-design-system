import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{ca as r,la as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{Bt as s,Rt as c,jt as l}from"./suggested-BHE8RDF5.js";import{r as u,t as d}from"./AutoVariants-CdN6_Ohk.js";var f,p=e((()=>{i(),o(),i(),f=a(r)})),m,h,g,_,v,y,b,x,S,C,w,T,E,D;e((()=>{n(),p(),c(),u(),t(),{fn:m,expect:h,userEvent:g,within:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y={title:`App Components/Display/Read More`,component:f,loaders:[s(`lucide-chevron-up`)],argTypes:{height:{control:{type:`number`,min:20,step:20},description:`Collapsed max height in px.`},withIcon:{control:`boolean`,description:`Add a chevron that flips on expand.`},readMoreTitle:{control:`text`,description:`Overrides the translated "Read more" label.`},readLessTitle:{control:`text`,description:`Overrides the translated "Read less" label.`},viewOnly:{control:`boolean`,description:"Toggle emits `view` instead of expanding in place."},"onUpdate:expanded":{action:`update:expanded`,table:{category:`Events`}},onView:{action:`view`,table:{category:`Events`}},default:{control:!1,description:`Content to clamp.`,table:{category:`Slots`}}},args:{height:80,withIcon:!1,readMoreTitle:void 0,readLessTitle:void 0,viewOnly:!1,"onUpdate:expanded":m(),onView:m()},render:e=>({components:{FlotoReadMore:f},setup:()=>({args:e,text:l}),template:`
      <div style="max-width:560px">
        <FlotoReadMore v-bind="args">
          <p v-for="(p, i) in text.split('\\n\\n')" :key="i" class="mb-2">{{ p }}</p>
        </FlotoReadMore>
      </div>`}),parameters:{docs:{description:{component:"Clamps long content (ticket descriptions, remarks, approval notes) to a fixed\nheight and adds a **Read more / Read less** link. The toggle only appears when\nthe measured content is taller than `height` (measured ~450 ms after mount and\non every resize).\n\nUse `viewOnly` when the surface is too narrow to expand in place — the toggle\nthen emits `view` so the host can open a dialog. For one-line truncation use\nCSS `truncate` + tooltip instead."}}}},b={},x={play:async({canvasElement:e,args:t})=>{let n=_(e),r=await n.findByText(`Read More`,{},{timeout:3e3});await g.click(r),await v(()=>h(t[`onUpdate:expanded`]).toHaveBeenCalledWith(!0));let i=await n.findByText(`Read Less`);await v(()=>h(n.getByText(/Business impact/)).toBeVisible()),await g.click(i),await v(()=>h(t[`onUpdate:expanded`]).toHaveBeenLastCalledWith(!1)),await h(await n.findByText(`Read More`)).toBeInTheDocument()}},S={args:{withIcon:!0,height:92}},C={args:{withIcon:!0,readMoreTitle:`View full message`,readLessTitle:`Hide message`}},w={args:{viewOnly:!0,readMoreTitle:`View full description`,height:40},play:async({canvasElement:e,args:t})=>{let n=_(e);await g.click(await n.findByText(`View full description`,{},{timeout:3e3})),await h(t.onView).toHaveBeenCalledTimes(1),await h(t[`onUpdate:expanded`]).not.toHaveBeenCalled()}},T={render:e=>({components:{FlotoReadMore:f},setup:()=>({args:e}),template:`
      <div style="max-width:560px">
        <FlotoReadMore v-bind="args">
          <p>Printer on 3rd floor shows paper jam. Cleared by Daniel Brooks at 10:42.</p>
        </FlotoReadMore>
      </div>`}),play:async({canvasElement:e})=>{let t=_(e);await t.findByText(/Printer on 3rd floor/),await new Promise(e=>setTimeout(e,700)),await h(t.queryByText(`Read More`)).toBeNull()}},E=d(y,`FlotoReadMore`),D=[`Playground`,`ExpandAndCollapse`,`WithIcon`,`CustomLabels`,`ViewOnly`,`ShortContent`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const more = await canvas.findByText('Read More', {}, { timeout: 3000 })
    await userEvent.click(more)
    await waitFor(() => expect(args['onUpdate:expanded']).toHaveBeenCalledWith(true))
    const less = await canvas.findByText('Read Less')
    await waitFor(() => expect(canvas.getByText(/Business impact/)).toBeVisible())
    await userEvent.click(less)
    await waitFor(() => expect(args['onUpdate:expanded']).toHaveBeenLastCalledWith(false))
    await expect(await canvas.findByText('Read More')).toBeInTheDocument()
  },
}`,...x.parameters?.docs?.source},description:{story:"Click the toggle: content expands, label flips, `update:expanded` fires.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { withIcon: true, height: 92 } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { withIcon: true, readMoreTitle: 'View full message', readLessTitle: 'Hide message' },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { viewOnly: true, readMoreTitle: 'View full description', height: 40 },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByText('View full description', {}, { timeout: 3000 }))
    await expect(args.onView).toHaveBeenCalledTimes(1)
    await expect(args['onUpdate:expanded']).not.toHaveBeenCalled()
  },
}`,...w.parameters?.docs?.source},description:{story:"`viewOnly`: the toggle asks the host to open the value elsewhere.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FlotoReadMore },
    setup: () => ({ args }),
    template: \`
      <div style="max-width:560px">
        <FlotoReadMore v-bind="args">
          <p>Printer on 3rd floor shows paper jam. Cleared by Daniel Brooks at 10:42.</p>
        </FlotoReadMore>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText(/Printer on 3rd floor/)
    await new Promise((r) => setTimeout(r, 700))
    await expect(canvas.queryByText('Read More')).toBeNull()
  },
}`,...T.parameters?.docs?.source},description:{story:"Content shorter than `height`: no toggle is rendered.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoReadMore')`,...E.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...E.parameters?.docs?.description}}}}))();export{E as AllVariants,C as CustomLabels,x as ExpandAndCollapse,b as Playground,T as ShortContent,w as ViewOnly,S as WithIcon,D as __namedExportsOrder,y as default};