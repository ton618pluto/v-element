<template>
  <div class="virtual-demo-page">
    <header class="hero">
      <div>
        <p class="eyebrow">VirtualList Remote Pagination Demo</p>
        <h1>父组件全量累积 vs 窗口化保留</h1>
        <p class="hero-copy">
          两个示例都使用同一个 <code>VirtualList</code> 组件。区别只在父组件怎么拿分页数据、怎么保留已经加载过的数据。
        </p>
      </div>
    </header>

    <section class="summary-grid">
      <article class="summary-card summary-card--green">
        <h2>全量累积</h2>
        <p>父组件每次拿到新页，都直接拼到已有列表后面。滚回去不需要重新请求，但内存会持续增长。</p>
        <ul>
          <li>适合商品流、长列表浏览</li>
          <li>已加载页全部保留在内存里</li>
          <li>再次滑回旧区域，直接复用已有数据</li>
        </ul>
      </article>
      <article class="summary-card summary-card--amber">
        <h2>窗口化保留</h2>
        <p>父组件只保留最近几页数据。超出窗口就丢掉最早或最晚的一页，用更稳定的内存换取更复杂的滚动修正。</p>
        <ul>
          <li>适合聊天、日志、超长 feed</li>
          <li>只保留固定页数窗口</li>
          <li>被淘汰的数据回头再看时需要重拉</li>
        </ul>
      </article>
    </section>

    <section class="demo-grid">
      <article class="demo-card">
        <div class="demo-head">
          <div>
            <p class="demo-tag">Case A</p>
            <h2>商品列表 · 全量累积</h2>
          </div>
          <button class="ghost-btn" type="button" @click="resetAccumulation">
            重置数据
          </button>
        </div>

        <div class="metrics">
          <span>已加载页：{{ accumulationLoadedPages.join(', ') }}</span>
          <span>当前 items：{{ accumulationItems.length }}</span>
          <span>{{ accumulationLoading ? '请求中...' : accumulationHasMore ? '继续下滑会自动取下一页' : '已全部加载' }}</span>
        </div>

        <VirtualList
          :items="accumulationItems"
          :height="440"
          item-key="id"
          :sizing="{ mode: 'fixed', itemSize: accumulationRowHeight }"
          :overscan="5"
          :has-more-after="accumulationHasMore"
          :loading-after="accumulationLoading"
          :preload-after="5"
          class="demo-list"
          @load-more-after="loadAccumulationNextPage"
        >
          <template #default="{ item, index }">
            <div class="product-row" :style="{ height: `${accumulationRowHeight}px` }">
              <div>
                <strong>{{ item.name }}</strong>
                <p>{{ item.category }} · 第 {{ item.page }} 页</p>
              </div>
              <div class="product-side">
                <span>￥{{ item.price }}</span>
                <small>#{{ index + 1 }}</small>
              </div>
            </div>
          </template>
          <template #loading-after>
            <div class="loading-row">模拟请求下一页商品中...</div>
          </template>
        </VirtualList>
      </article>

      <article class="demo-card">
        <div class="demo-head">
          <div>
            <p class="demo-tag">Case B</p>
            <h2>活动流 · 窗口化保留</h2>
          </div>
          <div class="head-actions">
            <button class="ghost-btn" type="button" @click="scrollWindowToMiddle">
              回到中间
            </button>
            <button class="ghost-btn" type="button" @click="resetWindowing">
              重置数据
            </button>
          </div>
        </div>

        <div class="metrics">
          <span>保留页窗口：{{ retainedPageWindow }}</span>
          <span>保留页数上限：{{ windowPageLimit }}</span>
          <span>当前 items：{{ windowItems.length }}</span>
        </div>
        <div class="metrics">
          <span>顶部继续上滑可取更旧页</span>
          <span>底部继续下滑可取更新页</span>
          <span>{{ windowLoadingBefore || windowLoadingAfter ? '请求中...' : '窗口内滚动稳定，超出窗口会淘汰旧页' }}</span>
        </div>

        <VirtualList
          ref="windowListRef"
          :items="windowItems"
          :height="440"
          item-key="id"
          :sizing="{ mode: 'fixed', itemSize: windowRowHeight }"
          :overscan="4"
          :has-more-before="windowHasMoreBefore"
          :has-more-after="windowHasMoreAfter"
          :loading-before="windowLoadingBefore"
          :loading-after="windowLoadingAfter"
          :preload-before="2"
          :preload-after="2"
          class="demo-list"
          @load-more-before="loadWindowBefore"
          @load-more-after="loadWindowAfter"
        >
          <template #loading-before>
            <div class="loading-row loading-row--top">模拟请求更早活动...</div>
          </template>
          <template #default="{ item }">
            <div class="activity-row" :style="{ height: `${windowRowHeight}px` }">
              <div class="activity-marker" :class="`activity-marker--${item.tone}`"></div>
              <div class="activity-body">
                <strong>{{ item.title }}</strong>
                <p>{{ item.summary }}</p>
              </div>
              <div class="activity-side">
                <span>P{{ item.page }}</span>
                <small>{{ item.id }}</small>
              </div>
            </div>
          </template>
          <template #loading-after>
            <div class="loading-row">模拟请求更新活动...</div>
          </template>
        </VirtualList>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import VirtualList from '../components/VirtualList/VirtualList.vue'
import type { VirtualListExposed } from '../components/VirtualList/types'

interface ProductItem {
  id: number
  page: number
  name: string
  category: string
  price: number
}

interface ActivityItem {
  id: number
  page: number
  title: string
  summary: string
  tone: 'green' | 'blue' | 'orange' | 'rose'
}

const accumulationTotalPages = 8
const accumulationPageSize = 12
const accumulationRowHeight = 68
const accumulationItems = ref<ProductItem[]>([])
const accumulationLoadedPages = ref<number[]>([])
const accumulationLoading = ref(false)
const accumulationNextPage = ref(1)
const accumulationHasMore = computed(() => accumulationNextPage.value <= accumulationTotalPages)

const windowTotalPages = 12
const windowPageSize = 8
const windowPageLimit = 4
const windowRowHeight = 76
const windowPages = ref<Map<number, ActivityItem[]>>(new Map())
const windowLoadingBefore = ref(false)
const windowLoadingAfter = ref(false)
const windowStartPage = ref(4)
const windowEndPage = ref(7)
const windowListRef = ref<VirtualListExposed | null>(null)

const accumulationItemsFlat = (pages: number[]) => {
  return pages.flatMap((page) => createProductPage(page))
}

const windowItems = computed(() => {
  const pages = Array.from(windowPages.value.keys()).sort((a, b) => a - b)
  return pages.flatMap((page) => windowPages.value.get(page) ?? [])
})

const retainedPageWindow = computed(() => {
  if (!windowPages.value.size) return '-'
  const pages = Array.from(windowPages.value.keys()).sort((a, b) => a - b)
  return `${pages[0]} - ${pages[pages.length - 1]}`
})

const windowHasMoreBefore = computed(() => windowStartPage.value > 1)
const windowHasMoreAfter = computed(() => windowEndPage.value < windowTotalPages)

function createProductPage(page: number): ProductItem[] {
  return Array.from({ length: accumulationPageSize }, (_, index) => {
    const sequence = (page - 1) * accumulationPageSize + index + 1
    return {
      id: sequence,
      page,
      name: `商品 ${sequence}`,
      category: ['服饰', '数码', '家居', '图书'][sequence % 4],
      price: 80 + (sequence % 11) * 13
    }
  })
}

function createActivityPage(page: number): ActivityItem[] {
  return Array.from({ length: windowPageSize }, (_, index) => {
    const sequence = (page - 1) * windowPageSize + index + 1
    return {
      id: sequence,
      page,
      title: `活动 ${sequence}`,
      summary: `这是第 ${page} 页的数据。窗口化策略只保留最近 ${windowPageLimit} 页，超出的页会被父组件淘汰。`,
      tone: ['green', 'blue', 'orange', 'rose'][sequence % 4] as ActivityItem['tone']
    }
  })
}

function resetAccumulation() {
  accumulationLoadedPages.value = [1, 2]
  accumulationItems.value = accumulationItemsFlat(accumulationLoadedPages.value)
  accumulationNextPage.value = 3
  accumulationLoading.value = false
}

function loadAccumulationNextPage() {
  if (accumulationLoading.value || !accumulationHasMore.value) return
  accumulationLoading.value = true

  const page = accumulationNextPage.value
  setTimeout(() => {
    accumulationLoadedPages.value = [...accumulationLoadedPages.value, page]
    accumulationItems.value = [...accumulationItems.value, ...createProductPage(page)]
    accumulationNextPage.value += 1
    accumulationLoading.value = false
  }, 900)
}

function resetWindowing() {
  const initialPages = [4, 5, 6, 7]
  const nextMap = new Map<number, ActivityItem[]>()
  initialPages.forEach((page) => {
    nextMap.set(page, createActivityPage(page))
  })
  windowPages.value = nextMap
  windowStartPage.value = initialPages[0]
  windowEndPage.value = initialPages[initialPages.length - 1]
  windowLoadingBefore.value = false
  windowLoadingAfter.value = false

  nextTick(() => {
    scrollWindowToMiddle()
  })
}

function scrollWindowToMiddle() {
  const middleIndex = Math.floor(windowItems.value.length / 2)
  windowListRef.value?.scrollToIndex(middleIndex, 'center')
}

function loadWindowBefore() {
  if (windowLoadingBefore.value || !windowHasMoreBefore.value) return
  windowLoadingBefore.value = true

  const targetPage = windowStartPage.value - 1
  setTimeout(() => {
    const nextMap = new Map(windowPages.value)
    nextMap.set(targetPage, createActivityPage(targetPage))

    if (nextMap.size > windowPageLimit) {
      nextMap.delete(windowEndPage.value)
      windowEndPage.value -= 1
    }

    windowPages.value = nextMap
    windowStartPage.value = targetPage
    windowLoadingBefore.value = false
  }, 800)
}

function loadWindowAfter() {
  if (windowLoadingAfter.value || !windowHasMoreAfter.value) return
  windowLoadingAfter.value = true

  const targetPage = windowEndPage.value + 1
  setTimeout(() => {
    const currentOffset = windowListRef.value?.getScrollOffset() ?? 0
    const nextMap = new Map(windowPages.value)
    nextMap.set(targetPage, createActivityPage(targetPage))
    let removedCount = 0

    if (nextMap.size > windowPageLimit) {
      removedCount = (nextMap.get(windowStartPage.value) ?? []).length
      nextMap.delete(windowStartPage.value)
      windowStartPage.value += 1
    }

    windowPages.value = nextMap
    windowEndPage.value = targetPage
    windowLoadingAfter.value = false

    if (removedCount > 0) {
      nextTick(() => {
        windowListRef.value?.scrollTo(currentOffset - removedCount * windowRowHeight)
      })
    }
  }, 800)
}

onMounted(() => {
  resetAccumulation()
  resetWindowing()
})
</script>

<style scoped>
.virtual-demo-page {
  min-height: 100vh;
  padding: 32px;
  background:
    radial-gradient(circle at top left, rgba(16, 185, 129, 0.18), transparent 28%),
    radial-gradient(circle at top right, rgba(251, 191, 36, 0.2), transparent 26%),
    linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%);
  color: #172033;
}

.hero {
  max-width: 1100px;
  margin: 0 auto 24px;
  padding: 28px 30px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(18px);
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #0f766e;
}

.hero h1 {
  margin: 0;
  font-size: 34px;
  line-height: 1.15;
}

.hero-copy {
  max-width: 760px;
  margin: 14px 0 0;
  line-height: 1.75;
  color: #475569;
}

.summary-grid,
.demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  max-width: 1100px;
  margin: 0 auto;
}

.summary-grid {
  margin-bottom: 20px;
}

.summary-card,
.demo-card {
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 16px 50px rgba(15, 23, 42, 0.06);
}

.summary-card {
  padding: 22px 24px;
}

.summary-card h2,
.demo-card h2 {
  margin: 0 0 10px;
  font-size: 22px;
}

.summary-card p,
.summary-card li {
  color: #475569;
  line-height: 1.75;
}

.summary-card ul {
  margin: 12px 0 0;
  padding-left: 18px;
}

.summary-card--green {
  background: linear-gradient(180deg, rgba(236, 253, 245, 0.96), rgba(255, 255, 255, 0.96));
}

.summary-card--amber {
  background: linear-gradient(180deg, rgba(255, 251, 235, 0.96), rgba(255, 255, 255, 0.96));
}

.demo-card {
  padding: 22px;
}

.demo-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 14px;
}

.demo-tag {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #64748b;
}

.head-actions {
  display: flex;
  gap: 10px;
}

.ghost-btn {
  height: 36px;
  padding: 0 14px;
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  background: #fff;
  color: #334155;
  cursor: pointer;
}

.ghost-btn:hover {
  border-color: #94a3b8;
}

.metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}

.metrics span {
  padding: 6px 10px;
  border-radius: 999px;
  background: #f8fafc;
  color: #475569;
  font-size: 12px;
}

.demo-list {
  overflow-x: hidden;
  overflow-y: auto;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background: #fff;
}

.product-row,
.activity-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 18px;
  border-bottom: 1px solid #eef2f7;
}

.product-row:nth-child(odd) {
  background: #fcfdfd;
}

.product-row p,
.activity-body p {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 13px;
}

.product-side,
.activity-side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  color: #0f172a;
}

.product-side small,
.activity-side small {
  color: #94a3b8;
}

.activity-row {
  justify-content: flex-start;
  background: linear-gradient(90deg, rgba(248, 250, 252, 0.65), rgba(255, 255, 255, 0.98));
}

.activity-marker {
  width: 10px;
  height: 46px;
  border-radius: 999px;
  flex: 0 0 auto;
}

.activity-marker--green {
  background: linear-gradient(180deg, #34d399, #059669);
}

.activity-marker--blue {
  background: linear-gradient(180deg, #60a5fa, #2563eb);
}

.activity-marker--orange {
  background: linear-gradient(180deg, #fbbf24, #ea580c);
}

.activity-marker--rose {
  background: linear-gradient(180deg, #fb7185, #e11d48);
}

.activity-body {
  flex: 1;
  min-width: 0;
}

.activity-side {
  margin-left: auto;
}

.loading-row {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  background: linear-gradient(90deg, #f8fafc, #f1f5f9);
  border-top: 1px solid #eef2f7;
}

.loading-row--top {
  border-top: 0;
  border-bottom: 1px solid #eef2f7;
}

@media (max-width: 960px) {
  .virtual-demo-page {
    padding: 18px;
  }

  .summary-grid,
  .demo-grid {
    grid-template-columns: 1fr;
  }

  .demo-head {
    flex-direction: column;
  }

  .head-actions {
    width: 100%;
  }
}
</style>
