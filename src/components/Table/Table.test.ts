import { describe, expect, test } from 'vitest'
import { mount } from '@vue/test-utils'
import Table from './Table.vue'

const columns = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'age', title: 'Age' },
  { key: 'address', title: 'Address' }
]

const data = [
  { name: 'Tom', age: 20, address: 'Beijing' },
  { name: 'Lucy', age: 18, address: 'Shanghai' },
  { name: 'Jack', age: 25, address: 'Guangzhou' }
]

describe('Table.vue', () => {
  test('renders table with columns and data', () => {
    const wrapper = mount(Table, {
      props: { columns, data }
    })

    // Check header
    expect(wrapper.find('.vk-table__header').exists()).toBeTruthy()
    const headers = wrapper.findAll('.vk-table__header th')
    expect(headers.length).toBe(3)

    // Check body rows
    const rows = wrapper.findAll('.vk-table__row')
    expect(rows.length).toBe(3)
  })

  test('renders correct cell content', () => {
    const wrapper = mount(Table, {
      props: { columns, data }
    })

    const cells = wrapper.findAll('.vk-table__cell')
    expect(cells[0].text()).toBe('Tom')
    expect(cells[1].text()).toBe('20')
    expect(cells[2].text()).toBe('Beijing')
  })

  test('applies stripe style', () => {
    const wrapper = mount(Table, {
      props: { columns, data, stripe: true }
    })

    expect(wrapper.classes()).toContain('vk-table--stripe')
  })

  test('applies border style', () => {
    const wrapper = mount(Table, {
      props: { columns, data, border: true }
    })

    expect(wrapper.classes()).toContain('vk-table--border')
  })

  test('emits sort-change event', async () => {
    const wrapper = mount(Table, {
      props: { columns, data }
    })

    const sortableHeader = wrapper.find('.vk-table__header-cell--sortable')
    await sortableHeader.trigger('click')

    expect(wrapper.emitted()).toHaveProperty('sort-change')
  })

  test('renders selection column', () => {
    const wrapper = mount(Table, {
      props: { columns, data, selection: 'multiple' }
    })

    expect(wrapper.find('.vk-table__selection-cell').exists()).toBeTruthy()
  })

  test('toggles row selection', async () => {
    const wrapper = mount(Table, {
      props: { columns, data, selection: 'multiple' }
    })

    const checkbox = wrapper.find('.vk-table__checkbox')
    await checkbox.trigger('click')

    expect(wrapper.emitted()).toHaveProperty('selection-change')
  })

  test('custom cell slot', () => {
    const wrapper = mount(Table, {
      props: { columns, data },
      slots: {
        'cell-name': '<span class="custom">Custom Name</span>'
      }
    })

    const customCell = wrapper.find('.vk-table__cell .custom')
    expect(customCell.exists()).toBeTruthy()
  })
})