import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,H as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{$o as o,Qo as s,n as c,t as l}from"./iframe-Be0r8N0f.js";import{r as u,t as d}from"./AutoVariants-CdN6_Ohk.js";var f,p=e((()=>{o(),l(),o(),f=c(s)})),m,h,g,_,v,y,b,x,S,C;e((()=>{n(),a(),p(),u(),t(),{fn:m,expect:h,userEvent:g,within:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y={title:`App Components/Navigation/Action Menu Wrapper`,component:f,argTypes:{default:{control:!1,description:`Dropdown with its menu`,table:{category:`Slots`}},onAction:{action:`action`,table:{category:`Events`}}},args:{onAction:m()},render:e=>({components:{FlotoActionMenuWrapper:f},setup(){let t=r(null),n=r(null),a=r(!1);return{wrapper:t,menuRef:n,open:a,actions:[{key:`approval`,icon:`my-approval`,label:`Ask for Approval`},{key:`barcode`,icon:`barcode`,label:`Add Barcode`},{key:`scan`,icon:`sync`,label:`Scan Now`},{key:`archive`,icon:`archive`,label:`Archive`}],onOpenChange:e=>{a.value=e,e&&i(()=>t.value?.updateMenuItems(n.value))},run:t=>{e.onAction(t.key),a.value=!1}}},template:`
      <FlotoActionMenuWrapper ref="wrapper">
        <MDropdown :open="open" @openChange="onOpenChange">
          <template #trigger>
            <MButton variant="neutral-lighter" aria-label="More actions" class="!p-0">
              <MIcon name="lucide-more-vertical" size="xl" />
            </MButton>
          </template>
          <template #menu>
            <MMenu ref="menuRef" class="action-menu" :selectable="false">
              <MMenuItem v-for="a in actions" :key="a.key" @click="run(a)">
                <div id="action-menu-child"><MIcon :name="a.icon" class="action-menu-icon" /><span class="ml-1">{{ a.label }}</span></div>
              </MMenuItem>
            </MMenu>
          </template>
        </MDropdown>
      </FlotoActionMenuWrapper>`}),parameters:{docs:{description:{component:'Adds keyboard navigation to a "more actions" dropdown menu: after the menu\nopens, call `updateMenuItems(menuEl)` (exposed) and ↑/↓/Home/End move the\nhighlight, Enter/Space activate, Esc closes. It renders only a `role="menu"`\nwrapper — the trigger, `MDropdown` and `MMenu` are the caller\'s (see the\nasset and discovery action menus). Mark the clickable element in an item with\n`id="action-menu-child"`.'}}}},b={},x={name:`Keyboard navigation`,play:async({canvasElement:e,args:t})=>{let n=_(e);await g.click(n.getByRole(`button`,{name:`More actions`}));let r=_(document.body);await v(()=>h(r.getByText(`Add Barcode`)).toBeVisible()),await v(()=>h(document.activeElement?.textContent).toContain(`Ask for Approval`),{timeout:3e3}),await g.keyboard(`{ArrowDown}`),await v(()=>h(document.activeElement?.textContent).toContain(`Add Barcode`)),await g.keyboard(`{End}`),await v(()=>h(document.activeElement?.textContent).toContain(`Archive`)),await g.click(r.getByText(`Scan Now`)),await v(()=>h(t.onAction).toHaveBeenCalledWith(`scan`))}},S=d(y,`FlotoActionMenuWrapper`),C=[`Playground`,`KeyboardNavigation`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Keyboard navigation',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'More actions' }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Add Barcode')).toBeVisible())
    // updateMenuItems focuses the first item after ~200 ms
    await waitFor(
      () => expect(document.activeElement?.textContent).toContain('Ask for Approval'),
      { timeout: 3000 }
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(document.activeElement?.textContent).toContain('Add Barcode'))
    await userEvent.keyboard('{End}')
    await waitFor(() => expect(document.activeElement?.textContent).toContain('Archive'))
    await userEvent.click(body.getByText('Scan Now'))
    await waitFor(() => expect(args.onAction).toHaveBeenCalledWith('scan'))
  },
}`,...x.parameters?.docs?.source},description:{story:`Open the menu, move down with the keyboard and activate with Enter.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoActionMenuWrapper')`,...S.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...S.parameters?.docs?.description}}}}))();export{S as AllVariants,x as KeyboardNavigation,b as Playground,C as __namedExportsOrder,y as default};