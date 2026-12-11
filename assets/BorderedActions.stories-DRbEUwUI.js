import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{Io as r,Lo as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{i(),o(),i(),l=a(r)})),d,f,p,m,h,g,_,v,y,b,x,S,C;e((()=>{n(),u(),s(),t(),{fn:d,expect:f,userEvent:p,within:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g={title:`App Components/Layout/Bordered Actions`,component:l,argTypes:{active:{control:`boolean`,description:`Force the outline + actions on`},disabled:{control:`boolean`,description:`No outline, no actions`},size:{control:`inline-radio`,options:[`default`,`small`],description:"`small` = tighter action tab"},actions:{control:!1,description:`Buttons in the action tab`,table:{category:`Slots`}},default:{control:!1,description:`Framed content`,table:{category:`Slots`}}},args:{active:!1,disabled:!1,size:`default`,onEdit:d(),onRemove:d()},render:e=>({components:{FlotoBorderedActions:l},setup:()=>({args:e}),template:`
      <div style="width:520px; padding-top:56px">
        <FlotoBorderedActions :active="args.active" :disabled="args.disabled" :size="args.size">
          <template #actions>
            <MButton variant="transparent" size="small" aria-label="Edit field" @click="args.onEdit"><MIcon name="pencil" /></MButton>
            <MButton variant="transparent" size="small" aria-label="Remove field" @click="args.onRemove"><MIcon name="trash-alt" /></MButton>
          </template>
          <div class="py-2">
            <div class="mb-1 font-medium">Asset Tag</div>
            <MInput placeholder="e.g. AST-00231" />
          </div>
        </FlotoBorderedActions>
      </div>`}),parameters:{docs:{description:{component:"Hover frame used by the form builder: on hover (or when `active`) the block\ngets a dashed outline and an action tab (edit, duplicate, delete) appears\nabove its top-right corner. Leave room above the block for the tab.\n`disabled` turns it into a plain wrapper (e.g. outside builder mode)."}}}},_={},v={args:{active:!0}},y={args:{active:!0,size:`small`}},b={args:{active:!0,disabled:!0}},x={name:`Hover reveals actions`,play:async({canvasElement:e,args:t})=>{let n=m(e),r=e.querySelector(`.bordered-actions`);await p.hover(r),await h(()=>f(r.classList.contains(`active`)).toBe(!0)),await p.click(n.getByRole(`button`,{name:`Edit field`})),await f(t.onEdit).toHaveBeenCalled()}},S=c(g,`FlotoBorderedActions`),C=[`Playground`,`Active`,`Small`,`Disabled`,`HoverRevealsActions`,`AllVariants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { active: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { active: true, size: 'small' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { active: true, disabled: true } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Hover reveals actions',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const frame = canvasElement.querySelector('.bordered-actions')
    await userEvent.hover(frame)
    await waitFor(() => expect(frame.classList.contains('active')).toBe(true))
    await userEvent.click(canvas.getByRole('button', { name: 'Edit field' }))
    await expect(args.onEdit).toHaveBeenCalled()
  },
}`,...x.parameters?.docs?.source},description:{story:`Hover reveals the action tab; clicking an action fires it.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoBorderedActions')`,...S.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...S.parameters?.docs?.description}}}}))();export{v as Active,S as AllVariants,b as Disabled,x as HoverRevealsActions,_ as Playground,y as Small,C as __namedExportsOrder,g as default};