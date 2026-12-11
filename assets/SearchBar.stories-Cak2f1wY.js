import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{ft as r,n as i,pt as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";import{n as l,t as u}from"./keys-DVuBR6aH.js";var d,f=e((()=>{a(),o(),a(),d=i(r)})),p,m,h,g,_,v,y,b,x,S,C,w,T,E;e((()=>{n(),f(),s(),u(),t(),{expect:p,fn:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`App Components/Search/Search Bar`,component:d,argTypes:{moduleName:{control:`select`,options:[`request`,`problem`,`change`,`asset`,`knowledge`],description:`Module whose search sources (fields) are offered — required.`},onlyKeywords:{control:`boolean`,description:`Keywords only — skips loading field sources.`},preventSupportedApi:{control:`boolean`},subModuleName:{control:`text`},credentialProfileType:{control:`text`},isRequester:{control:`boolean`,description:`Support-portal flavour (requester fields).`},allowSaveSearch:{control:`boolean`,description:`(forwarded) Show save-search when criteria exist.`},allowKeywords:{control:`boolean`,description:`(forwarded) Allow free-text keywords on Enter.`},searchBarPlaceholder:{control:`text`,description:`(forwarded) Placeholder text.`},modelValue:{control:`object`,description:`Current criteria (v-model).`},onChange:{action:`change`,table:{category:`Events`},description:`Server-shaped qualification.`},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}}},args:{moduleName:`request`,onlyKeywords:!0,allowSaveSearch:!1,onChange:m(),"onUpdate:modelValue":m()},render:e=>({setup:()=>({args:e}),template:`<div style="width: 520px"><FlotoSearchBar v-bind="args" /></div>`}),parameters:{docs:{description:{component:"`FlotoSearchBar` is the list-page search: free-text keywords plus (unless\n`only-keywords`) field qualifications built from the module's form\n(Subject, Priority, Requester …). It emits the server-ready qualification on\n`change` — wire it as `@change=\"handleSearchChange($event, refreshList)\"`\ninside `FlotoCrudContainer`'s `#add-controls`. There is no debounce: a\ncriterion is committed on Enter / selection, never per keystroke. For a\nsimple local filter box use `MInput` with a search prefix icon."}}}},y=e=>e.querySelector(`.search-param-selector input, input.search-param-selector`),b={},x={args:{onlyKeywords:!1}},S={args:{searchBarPlaceholder:`Search by subject, requester or ID`},play:async({canvasElement:e})=>{await p(y(e).getAttribute(`placeholder`)).toBe(`Search by subject, requester or ID`)}},C={play:async({canvasElement:e,args:t})=>{let n=y(e);await h.type(n,`VPN outage`),await new Promise(e=>setTimeout(e,400)),await p(t.onChange).not.toHaveBeenCalled(),await l(n),await _(()=>p(t.onChange).toHaveBeenCalledTimes(1));let r=JSON.stringify(t.onChange.mock.calls[0][0]);await p(r).toContain(`KeywordQualificationRest`),await p(r).toContain(`VPN outage`),await p(t[`onUpdate:modelValue`]).toHaveBeenCalled(),await _(()=>p(g(e).getByText(/VPN outage/)).toBeVisible())}},w={play:async({canvasElement:e,args:t})=>{let n=g(e);await h.type(y(e),`printer`),await l(y(e)),await _(()=>p(t.onChange).toHaveBeenCalledTimes(1)),await h.type(y(e),`floor 3`),await l(y(e)),await _(()=>p(t.onChange).toHaveBeenCalledTimes(2)),await p(JSON.stringify(t.onChange.mock.calls[1][0])).toContain(`floor 3`),await h.click(e.querySelector(`.clear-search`));let r=g(document.body),i=await _(()=>{let e=r.getAllByRole(`button`).find(e=>/^(yes|ok|confirm)$/i.test(e.textContent.trim()));return p(e).toBeTruthy(),e});await h.click(i),await _(()=>p(t.onChange).toHaveBeenCalledTimes(3)),await p(JSON.stringify(t.onChange.mock.calls[2][0])).not.toContain(`printer`),await _(()=>p(n.queryByText(/printer/)).toBeNull())}},T=c(v,`FlotoSearchBar`),E=[`Playground`,`WithFieldSources`,`CustomPlaceholder`,`TypeKeywordAndEnter`,`ClearSearch`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { onlyKeywords: false },
}`,...x.parameters?.docs?.source},description:{story:`Full source list (fields from the request form) — focus to see them.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { searchBarPlaceholder: 'Search by subject, requester or ID' },
  play: async ({ canvasElement }) => {
    await expect(input(canvasElement).getAttribute('placeholder')).toBe('Search by subject, requester or ID')
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const box = input(canvasElement)
    await userEvent.type(box, 'VPN outage')
    await new Promise((r) => setTimeout(r, 400))
    await expect(args.onChange).not.toHaveBeenCalled()
    await pressEnter(box)
    await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(1))
    const payload = JSON.stringify(args.onChange.mock.calls[0][0])
    await expect(payload).toContain('KeywordQualificationRest')
    await expect(payload).toContain('VPN outage')
    await expect(args['onUpdate:modelValue']).toHaveBeenCalled()
    await waitFor(() => expect(within(canvasElement).getByText(/VPN outage/)).toBeVisible())
  },
}`,...C.parameters?.docs?.source},description:{story:`Typing alone emits nothing; Enter commits a keyword and emits the qualification.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.type(input(canvasElement), 'printer')
    await pressEnter(input(canvasElement))
    await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(1))
    await userEvent.type(input(canvasElement), 'floor 3')
    await pressEnter(input(canvasElement))
    await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(2))
    await expect(JSON.stringify(args.onChange.mock.calls[1][0])).toContain('floor 3')

    await userEvent.click(canvasElement.querySelector('.clear-search'))
    const body = within(document.body)
    const yes = await waitFor(() => {
      const btn = body.getAllByRole('button').find((b) => /^(yes|ok|confirm)$/i.test(b.textContent.trim()))
      expect(btn).toBeTruthy()
      return btn
    })
    await userEvent.click(yes)
    await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(3))
    await expect(JSON.stringify(args.onChange.mock.calls[2][0])).not.toContain('printer')
    await waitFor(() => expect(canvas.queryByText(/printer/)).toBeNull())
  },
}`,...w.parameters?.docs?.source},description:{story:`Two keywords, then the clear (×) button asks to confirm and resets the criteria.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoSearchBar')`,...T.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...T.parameters?.docs?.description}}}}))();export{T as AllVariants,w as ClearSearch,S as CustomPlaceholder,b as Playground,C as TypeKeywordAndEnter,x as WithFieldSources,E as __namedExportsOrder,v as default};