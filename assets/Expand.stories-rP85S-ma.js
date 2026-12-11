import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{n as a,oo as o,so as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{s(),c(),s(),d=a(o)})),p,m,h,g,_,v,y,b,x;e((()=>{n(),i(),f(),l(),t(),{expect:p,userEvent:m,within:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_={title:`App Components/Layout/Expand`,component:d,argTypes:{default:{control:!1,description:"Single element toggled with `v-if`",table:{category:`Slots`}}},render:()=>({components:{FlotoExpand:d},setup:()=>({show:r(!1)}),template:`
      <div style="width:520px" class="sb-col">
        <div><MButton size="small" variant="default" @click="show = !show">{{ show ? 'Hide' : 'Show' }} SLA breakdown</MButton></div>
        <FlotoExpand>
          <div v-if="show" class="sb-frame" data-testid="panel">
            <div class="flex justify-between"><span>First response</span><span>45 min of 1 h</span></div>
            <div class="flex justify-between"><span>Resolution</span><span>6 h 10 min of 8 h</span></div>
            <div class="flex justify-between"><span>Paused (awaiting requester)</span><span>1 h 20 min</span></div>
          </div>
        </FlotoExpand>
      </div>`}),parameters:{docs:{description:{component:"Height transition for a single child that is added/removed with `v-if`.\nIt has no state of its own — wrap the element you toggle. When you also want\na trigger and open/closed state, use `FlotoExpandableView`, which is built on this."}}}},v={},y={name:`Toggle interaction`,play:async({canvasElement:e})=>{let t=h(e);p(t.queryByTestId(`panel`)).toBeNull(),await m.click(t.getByRole(`button`,{name:/Show SLA breakdown/})),await g(()=>p(t.getByText(`First response`)).toBeVisible()),await m.click(t.getByRole(`button`,{name:/Hide SLA breakdown/})),await g(()=>p(t.queryByTestId(`panel`)).toBeNull())}},b=u(_,`FlotoExpand`),x=[`Playground`,`ToggleInteraction`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Toggle interaction',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    expect(canvas.queryByTestId('panel')).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: /Show SLA breakdown/ }))
    await waitFor(() => expect(canvas.getByText('First response')).toBeVisible())
    await userEvent.click(canvas.getByRole('button', { name: /Hide SLA breakdown/ }))
    await waitFor(() => expect(canvas.queryByTestId('panel')).toBeNull())
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoExpand')`,...b.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...b.parameters?.docs?.description}}}}))();export{b as AllVariants,v as Playground,y as ToggleInteraction,x as __namedExportsOrder,_ as default};