import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import VirtualList from './VirtualList.vue'

class MockResizeObserver {
  static instances: MockResizeObserver[] = []
  callback: ResizeObserverCallback
  observed = new Set<Element>()

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback
    MockResizeObserver.instances.push(this)
  }

  observe = (element: Element) => {
    this.observed.add(element)
  }

  unobserve = (element: Element) => {
    this.observed.delete(element)
  }

  disconnect = () => {
    this.observed.clear()
  }

  trigger(element: Element) {
    this.callback([{ target: element } as ResizeObserverEntry], this as unknown as ResizeObserver)
  }
}

const items = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  label: `Item ${index + 1}`,
  size: 30 + (index % 3) * 10
}))

let rafCallbacks: FrameRequestCallback[] = []

async function flushAnimationFrame() {
  const callbacks = rafCallbacks
  rafCallbacks = []
  callbacks.forEach(callback => callback(performance.now()))
  await nextTick()
}

function mountFixedList(extraProps = {}, extraOptions: Record<string, any> = {}) {
  return mount(VirtualList, {
    props: {
      items,
      height: 120,
      itemKey: 'id',
      sizing: { mode: 'fixed', itemSize: 40 },
      overscan: 1,
      ...extraProps
    },
    attachTo: document.body,
    ...extraOptions
  })
}

beforeEach(() => {
  MockResizeObserver.instances = []
  rafCallbacks = []
  vi.stubGlobal('ResizeObserver', MockResizeObserver)
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    rafCallbacks.push(callback)
    return rafCallbacks.length
  })
  vi.stubGlobal('cancelAnimationFrame', vi.fn())
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    const raw = this.style.height || this.dataset.height || '0'
    const height = Number.parseFloat(raw) || 0
    return {
      width: 0,
      height,
      top: 0,
      left: 0,
      right: 0,
      bottom: height,
      x: 0,
      y: 0,
      toJSON() {
        return {}
      }
    } as DOMRect
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  document.body.innerHTML = ''
})

describe('VirtualList.vue', () => {
  test('renders only a visible subset in fixed mode', async () => {
    const wrapper = mountFixedList()

    await nextTick()

    const renderedItems = wrapper.findAll('.vk-virtual-list__item')
    expect(renderedItems.length).toBe(4)
    expect(wrapper.text()).toContain('Item 1')
    expect(wrapper.text()).not.toContain('Item 20')
  })

  test('updates rendered range and emits scroll event on scroll', async () => {
    const wrapper = mountFixedList()
    const viewport = wrapper.find('.vk-virtual-list').element as HTMLDivElement
    viewport.scrollTop = 160

    await wrapper.find('.vk-virtual-list').trigger('scroll')
    await flushAnimationFrame()

    expect((wrapper.emitted('scroll') ?? []).length).toBeGreaterThan(0)
    const rangePayload = wrapper.emitted('range-change')?.at(-1)?.[0] as { startIndex: number }
    expect(rangePayload.startIndex).toBe(4)
  })

  test('exposes imperative scrolling methods', async () => {
    const wrapper = mountFixedList()

    ;(wrapper.vm as unknown as { scrollToIndex: (index: number, align?: 'start') => void }).scrollToIndex(5, 'start')
    await nextTick()

    const viewport = wrapper.find('.vk-virtual-list').element as HTMLDivElement
    expect(viewport.scrollTop).toBe(200)
  })

  test('supports scrollToKey for loaded items', async () => {
    const wrapper = mountFixedList()

    const result = (wrapper.vm as unknown as { scrollToKey: (key: number, align?: 'start') => boolean }).scrollToKey(4, 'start')
    await nextTick()

    const viewport = wrapper.find('.vk-virtual-list').element as HTMLDivElement
    expect(result).toBeTruthy()
    expect(viewport.scrollTop).toBe(120)
  })

  test('measures dynamic items and emits item-resize', async () => {
    const wrapper = mount(VirtualList, {
      props: {
        items: items.slice(0, 6),
        height: 120,
        itemKey: 'id',
        sizing: { mode: 'dynamic', estimateSize: 40, observeResize: false },
        overscan: 1
      },
      slots: {
        default: ({ item, measureRef }: any) =>
          h('div', {
            ref: measureRef as any,
            style: { height: `${item.size}px` },
            'data-height': `${item.size}`
          }, item.label)
      },
      attachTo: document.body
    })

    await nextTick()

    const resizeEvents = wrapper.emitted('item-resize') ?? []
    expect(resizeEvents.length).toBeGreaterThan(0)
    const rendered = wrapper.findAll('.vk-virtual-list__item')
    expect(rendered.length).toBeGreaterThan(0)
  })

  test('preserves viewport when prepending items in fixed mode', async () => {
    const host = defineComponent({
      components: { VirtualList },
      data() {
        return {
          listItems: items.slice(0, 6)
        }
      },
      methods: {
        prepend() {
          this.listItems = [
            { id: -2, label: 'Prepended 1', size: 40 },
            { id: -1, label: 'Prepended 2', size: 40 },
            ...this.listItems
          ]
        }
      },
      template: `
        <VirtualList
          ref="list"
          :items="listItems"
          :height="120"
          item-key="id"
          :sizing="{ mode: 'fixed', itemSize: 40 }"
          :preserve-scroll-on-prepend="true"
        />
      `
    })

    const wrapper = mount(host, { attachTo: document.body })
    const list = wrapper.findComponent(VirtualList)
    ;(list.vm as unknown as { scrollTo: (offset: number) => void }).scrollTo(80)
    await nextTick()

    ;(wrapper.vm as unknown as { prepend: () => void }).prepend()
    await nextTick()
    await nextTick()

    const viewport = list.find('.vk-virtual-list').element as HTMLDivElement
    expect(viewport.scrollTop).toBe(160)
  })

  test('renders empty slot when there are no items', () => {
    const wrapper = mount(VirtualList, {
      props: {
        items: [],
        height: 120,
        itemKey: 'id',
        sizing: { mode: 'fixed', itemSize: 40 }
      },
      slots: {
        empty: '<div class="empty">Nothing here</div>'
      }
    })

    expect(wrapper.find('.empty').exists()).toBeTruthy()
  })

  test('emits load-more-after once while boundary stays active', async () => {
    const wrapper = mountFixedList({
      hasMoreAfter: true,
      preloadAfter: 1
    })
    const viewport = wrapper.find('.vk-virtual-list').element as HTMLDivElement
    viewport.scrollTop = 680

    await wrapper.find('.vk-virtual-list').trigger('scroll')
    await wrapper.find('.vk-virtual-list').trigger('scroll')
    await flushAnimationFrame()

    expect(wrapper.emitted('load-more-after')?.length).toBe(1)
  })

  test('re-arms load-more-after after loading completes', async () => {
    const wrapper = mountFixedList({
      hasMoreAfter: true,
      preloadAfter: 1,
      loadingAfter: true
    })
    const viewport = wrapper.find('.vk-virtual-list').element as HTMLDivElement
    viewport.scrollTop = 680

    await wrapper.find('.vk-virtual-list').trigger('scroll')
    await flushAnimationFrame()
    expect(wrapper.emitted('load-more-after')).toBeFalsy()

    await wrapper.setProps({ loadingAfter: false })
    await nextTick()

    expect(wrapper.emitted('load-more-after')?.length).toBe(1)
  })

  test('renders directional loading slots inside layout', async () => {
    const wrapper = mountFixedList({
      loadingBefore: true,
      loadingAfter: true
    }, {
      slots: {
        'loading-before': '<div class="loading-before">Loading older</div>',
        'loading-after': '<div class="loading-after">Loading newer</div>'
      }
    })

    await nextTick()

    expect(wrapper.find('.loading-before').exists()).toBeTruthy()
    expect(wrapper.find('.loading-after').exists()).toBeTruthy()
  })
})
