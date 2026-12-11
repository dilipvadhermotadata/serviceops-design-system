import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{Lo as r,Ro as i}from"./modulesStore-C-GhMfZ8.js";import{ha as a,ma as o,n as s,t as c}from"./iframe-Be0r8N0f.js";import{Ft as l,Pt as u,Rt as d}from"./suggested-BHE8RDF5.js";import{r as f,t as p}from"./AutoVariants-CdN6_Ohk.js";var m,h=e((()=>{a(),c(),a(),m=s(o)})),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;e((()=>{n(),i(),h(),d(),f(),t(),{fn:g,expect:_,userEvent:v,within:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x={title:`App Components/Display/Paginated List`,component:m,argTypes:{fetchFn:{control:!1,description:"`(limit, offset, sort) => Promise<{ items, total }>` — required."},pageSize:{control:{type:`number`,min:1},description:`Items per page.`},page:{control:{type:`number`,min:1},description:`Initial page (one-shot restore target).`},paging:{control:`boolean`,description:'`true` = page navigation, `false` = "load more" (appends).'},immediate:{control:`boolean`,description:`Fetch on mount.`},defaultSort:{control:`text`,description:"Initial sort key; prefix `-` for descending."},maxAllowedSelection:{control:`number`,description:`Max selected ids (0 = unlimited; oldest dropped).`},defaultSelectedItemIds:{control:`object`},allowKeyboardNavigation:{control:`boolean`,description:"Listens to `next-page` / `previous-page` bus events."},restoreThroughRefresh:{control:`boolean`},itemKeyProp:{control:`text`,description:`Identity key used to de-duplicate items.`},onPageChange:{action:`pageChange`,table:{category:`Events`}},onItemsReceived:{action:`itemsReceived`,table:{category:`Events`}},"onSelection-change":{action:`selection-change`,table:{category:`Events`}},default:{control:!1,description:"Scoped slot: `items, pageInfo, loading, loadingMore, error, navigateToPage, nextPage, previousPage, changePageSize, loadMoreItems, reset, refreshCurrentPage, toggleSelectItem, toggleSelectAll, selectedItemIds, applySort, sortedColumn, shouldRenderPagination, paginationMode …`",table:{category:`Slots`}}},args:{pageSize:5,page:1,paging:!0,immediate:!0,defaultSort:void 0,maxAllowedSelection:0,allowKeyboardNavigation:!1,restoreThroughRefresh:!0,itemKeyProp:`id`,fetchFn:l(u),onPageChange:g(),onItemsReceived:g(),"onSelection-change":g()},render:e=>({components:{FlotoPaginatedList:m},setup:()=>({args:e}),template:`
      <div style="max-width:820px">
        <FlotoPaginatedList v-bind="args" v-slot="{ items, loading, error, pageInfo, navigateToPage, changePageSize, shouldRenderPagination, applySort, sortedColumn, toggleSelectItem, selectedItemIds, loadMoreItems, paginationMode, loadingMore }">
          <div class="sb-frame" style="padding:0">
            <table class="w-full text-sm" data-testid="ticket-table">
              <thead>
                <tr class="text-left border-b border-[var(--border-color)]">
                  <th class="p-2 w-8"></th>
                  <th class="p-2 cursor-pointer" @click="applySort('name')">ID <span v-if="(sortedColumn||'').replace('-','')==='name'">{{ sortedColumn.startsWith('-') ? '↓' : '↑' }}</span></th>
                  <th class="p-2 cursor-pointer" @click="applySort('subject')">Subject <span v-if="(sortedColumn||'').replace('-','')==='subject'">{{ sortedColumn.startsWith('-') ? '↓' : '↑' }}</span></th>
                  <th class="p-2">Status</th>
                  <th class="p-2">Priority</th>
                  <th class="p-2">Technician</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="loading"><td colspan="6" class="p-4 text-center text-neutral-light">Loading tickets…</td></tr>
                <tr v-else-if="error"><td colspan="6"><FlotoLoadError size="small" /></td></tr>
                <tr v-else-if="!items.length"><td colspan="6"><FlotoNoData size="small" /></td></tr>
                <tr v-for="t in items" :key="t.id" class="border-b border-[var(--border-color)]">
                  <td class="p-2"><MCheckbox :checked="selectedItemIds.includes(t.id)" @change="toggleSelectItem(t)" /></td>
                  <td class="p-2 text-neutral-light">{{ t.name }}</td>
                  <td class="p-2">{{ t.subject }}</td>
                  <td class="p-2">{{ t.status }}</td>
                  <td class="p-2">{{ t.priority }}</td>
                  <td class="p-2">{{ t.technician }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-3 flex items-center justify-between">
            <small class="text-neutral-light whitespace-nowrap mr-4" data-testid="page-info">
              Page {{ pageInfo.current }} · {{ pageInfo.total }} tickets · {{ selectedItemIds.length }} selected
            </small>
            <MPagination
              v-if="shouldRenderPagination && paginationMode === 'paging'"
              :model-value="pageInfo.current"
              :page-size="pageInfo.pageSize"
              :total="pageInfo.total"
              :page-size-options="['5', '10', '25']"
              @change="navigateToPage"
              @update:page-size="changePageSize"
            />
            <MButton v-else-if="shouldRenderPagination" :loading="loadingMore" variant="neutral-lightest" @click="loadMoreItems">Load more</MButton>
          </div>
        </FlotoPaginatedList>
      </div>`}),parameters:{docs:{description:{component:"Renderless paging/selection engine behind every product list (it powers\n`FlotoCrudContainer`). It calls `fetchFn(limit, offset, sort)` — which must\nresolve `{ items, total }` — and exposes items, page info, loading/error,\nselection and sort helpers through its default scoped slot. It renders **no\nmarkup of its own**; the host draws the rows and the `MPagination`.\n\nReach for `FlotoCrudContainer` for a standard table page; use this directly\nonly for custom list layouts (cards, feeds, pickers)."}}}},S={},C={play:async({canvasElement:e,args:t})=>{let n=y(e);await n.findByText(`INC-1001`),await v.click(n.getByTitle(`2`)),await b(()=>_(n.getByText(`INC-1006`)).toBeInTheDocument()),await _(n.queryByText(`INC-1001`)).toBeNull(),await _(t.onPageChange).toHaveBeenLastCalledWith(2),await _(n.getByTestId(`page-info`)).toHaveTextContent(`Page 2`)}},w={args:{paging:!1},play:async({canvasElement:e})=>{let t=y(e);await t.findByText(`INC-1005`),await v.click(t.getByRole(`button`,{name:/load more/i})),await b(()=>_(t.getByText(`INC-1010`)).toBeInTheDocument()),await _(t.getByText(`INC-1001`)).toBeInTheDocument()}},T={play:async({canvasElement:e})=>{let t=y(e);await t.findByText(`INC-1001`),await v.click(t.getByText(`Subject`)),await b(()=>_(t.getByText(/^Access to SAP production/)).toBeInTheDocument()),await v.click(t.getByText(`Subject`)),await b(()=>_(t.getByText(/^Zoom room display/)).toBeInTheDocument())}},E={args:{maxAllowedSelection:2},play:async({canvasElement:e,args:t})=>{let n=y(e);await n.findByText(`INC-1001`);let r=n.getAllByRole(`checkbox`);await v.click(r[0]),await v.click(r[1]),await v.click(r[2]),await b(()=>_(n.getByTestId(`page-info`)).toHaveTextContent(`2 selected`)),await _(t[`onSelection-change`]).toHaveBeenCalled()}},D={args:{pageSize:10,fetchFn:(e,t)=>r.post(`/request/search/byqual`,{quals:[]},{params:{offset:t,size:e}}).then(e=>({items:e.objectList,total:e.totalCount}))},parameters:{mockApi:[{method:`post`,url:/\/request\/search/,response:e=>{let{offset:t=0,size:n=10}=e.params||{};return{objectList:u.slice(t,t+n),totalCount:u.length}}}]}},O={args:{fetchFn:()=>new Promise(()=>{})}},k={args:{fetchFn:()=>Promise.resolve({items:[],total:0})}},A={args:{fetchFn:()=>Promise.reject(Error(`Server error`))}},j=p(x,`FlotoPaginatedList`),M=[`Playground`,`Paging`,`LoadMore`,`Sorting`,`Selection`,`FromMockApi`,`Loading`,`Empty`,`ErrorState`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await canvas.findByText('INC-1001')
    await userEvent.click(canvas.getByTitle('2'))
    await waitFor(() => expect(canvas.getByText('INC-1006')).toBeInTheDocument())
    await expect(canvas.queryByText('INC-1001')).toBeNull()
    await expect(args.onPageChange).toHaveBeenLastCalledWith(2)
    await expect(canvas.getByTestId('page-info')).toHaveTextContent('Page 2')
  },
}`,...C.parameters?.docs?.source},description:{story:"Go to page 2 via the pagination: `pageChange` fires and the next five tickets render.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { paging: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText('INC-1005')
    await userEvent.click(canvas.getByRole('button', { name: /load more/i }))
    await waitFor(() => expect(canvas.getByText('INC-1010')).toBeInTheDocument())
    await expect(canvas.getByText('INC-1001')).toBeInTheDocument()
  },
}`,...w.parameters?.docs?.source},description:{story:'`paging: false` — "Load more" appends the next page under the current rows.',...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText('INC-1001')
    await userEvent.click(canvas.getByText('Subject'))
    await waitFor(() => expect(canvas.getByText(/^Access to SAP production/)).toBeInTheDocument())
    await userEvent.click(canvas.getByText('Subject'))
    await waitFor(() => expect(canvas.getByText(/^Zoom room display/)).toBeInTheDocument())
  },
}`,...T.parameters?.docs?.source},description:{story:"Click a header to sort; click again to reverse (`-subject`).",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { maxAllowedSelection: 2 },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await canvas.findByText('INC-1001')
    const boxes = canvas.getAllByRole('checkbox')
    await userEvent.click(boxes[0])
    await userEvent.click(boxes[1])
    await userEvent.click(boxes[2])
    await waitFor(() => expect(canvas.getByTestId('page-info')).toHaveTextContent('2 selected'))
    await expect(args['onSelection-change']).toHaveBeenCalled()
  },
}`,...E.parameters?.docs?.source},description:{story:"Selecting rows emits `selection-change`; `maxAllowedSelection: 2` drops the oldest pick.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    pageSize: 10,
    fetchFn: (limit, offset) =>
      api
        .post('/request/search/byqual', { quals: [] }, { params: { offset, size: limit } })
        .then((data) => ({ items: data.objectList, total: data.totalCount })),
  },
  parameters: {
    mockApi: [
      {
        method: 'post',
        url: /\\/request\\/search/,
        response: (config) => {
          const { offset = 0, size = 10 } = config.params || {}
          return { objectList: TICKETS.slice(offset, offset + size), totalCount: TICKETS.length }
        },
      },
    ],
  },
}`,...D.parameters?.docs?.source},description:{story:"Fetching through the product API client — answered by `parameters.mockApi`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { fetchFn: () => new Promise(() => {}) },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { fetchFn: () => Promise.resolve({ items: [], total: 0 }) },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { fetchFn: () => Promise.reject(new Error('Server error')) },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoPaginatedList')`,...j.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...j.parameters?.docs?.description}}}}))();export{j as AllVariants,k as Empty,A as ErrorState,D as FromMockApi,w as LoadMore,O as Loading,C as Paging,S as Playground,E as Selection,T as Sorting,M as __namedExportsOrder,x as default};