import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Frame2 from '../Frame2.vue'

// Task 16: 單元測試 - Computed Properties

describe('Frame2.vue - Computed Properties', () => {
  describe('filteredReservations', () => {
    let wrapper: ReturnType<typeof mount>

    beforeEach(() => {
      wrapper = mount(Frame2)
    })

    it('should filter reservations by active tab (default: active)', () => {
      // 預設應該顯示「有效」訂位
      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      expect(filtered.length).toBeGreaterThan(0)
      filtered.forEach((r: any) => {
        expect(r.status).toBe('active')
      })
    })

    it('should filter reservations when switching to completed tab', async () => {
      // 切換到「已完成」標籤
      await wrapper.findAll('button').find(btn => btn.text().includes('已完成'))?.trigger('click')

      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      filtered.forEach((r: any) => {
        expect(r.status).toBe('completed')
      })
    })

    it('should filter reservations when switching to cancelled tab', async () => {
      // 切換到「已取消」標籤
      await wrapper.findAll('button').find(btn => btn.text().includes('已取消'))?.trigger('click')

      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      filtered.forEach((r: any) => {
        expect(r.status).toBe('cancelled')
      })
    })

    it('should filter by search query - customer name', async () => {
      const searchInput = wrapper.find('input[type="text"]')
      await searchInput.setValue('王小明')

      const vm = wrapper.vm as any
      // 先切換到「已完成」標籤因為「王小明」在 completed 狀態
      await wrapper.findAll('button').find(btn => btn.text().includes('已完成'))?.trigger('click')

      const filtered = vm.filteredReservations

      expect(filtered.length).toBeGreaterThan(0)
      filtered.forEach((r: any) => {
        expect(r.customerName.toLowerCase()).toContain('王小明'.toLowerCase())
      })
    })

    it('should filter by search query - phone number', async () => {
      const searchInput = wrapper.find('input[type="text"]')
      await searchInput.setValue('886920111555')

      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      expect(filtered.length).toBeGreaterThan(0)
      filtered.forEach((r: any) => {
        expect(r.phone).toContain('886920111555')
      })
    })

    it('should filter by search query - card number', async () => {
      const searchInput = wrapper.find('input[type="text"]')
      await searchInput.setValue('CRM1234567890')

      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      expect(filtered.length).toBeGreaterThan(0)
      filtered.forEach((r: any) => {
        expect(r.cardNumber?.toLowerCase()).toContain('crm1234567890')
      })
    })

    it('should return empty array when search has no matches', async () => {
      const searchInput = wrapper.find('input[type="text"]')
      await searchInput.setValue('不存在的顧客名稱XYZ123')

      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      expect(filtered.length).toBe(0)
    })

    it('should filter by unassigned toggle - show only unassigned', async () => {
      // 找到並點擊篩選器開關
      const toggleButton = wrapper.findAll('button').find(btn =>
        btn.text().includes('OFF') || btn.text().includes('ON')
      )
      await toggleButton?.trigger('click')

      // 切換到有未排桌訂位的標籤（completed 或 cancelled）
      await wrapper.findAll('button').find(btn => btn.text().includes('已完成'))?.trigger('click')

      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      // 所有過濾後的訂位應該都沒有桌號
      filtered.forEach((r: any) => {
        expect(r.tables.length).toBe(0)
      })
    })

    it('should combine multiple filters - tab + search', async () => {
      // 切換到「已完成」標籤
      await wrapper.findAll('button').find(btn => btn.text().includes('已完成'))?.trigger('click')

      // 搜尋特定顧客
      const searchInput = wrapper.find('input[type="text"]')
      await searchInput.setValue('王')

      const vm = wrapper.vm as any
      const filtered = vm.filteredReservations

      // 所有結果應該同時符合「已完成」狀態和姓名包含「王」
      filtered.forEach((r: any) => {
        expect(r.status).toBe('completed')
        expect(r.customerName).toContain('王')
      })
    })
  })

  describe('tabCounts', () => {
    it('should count active reservations correctly', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const activeCount = vm.tabCounts.active
      expect(activeCount).toBeGreaterThan(0)
      expect(typeof activeCount).toBe('number')
    })

    it('should count completed reservations correctly', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const completedCount = vm.tabCounts.completed
      expect(completedCount).toBeGreaterThanOrEqual(0)
      expect(typeof completedCount).toBe('number')
    })

    it('should count cancelled reservations correctly', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const cancelledCount = vm.tabCounts.cancelled
      expect(cancelledCount).toBeGreaterThanOrEqual(0)
      expect(typeof cancelledCount).toBe('number')
    })

    it('should display correct counts in tab buttons', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const activeButton = wrapper.findAll('button').find(btn => btn.text().includes('有效'))
      const completedButton = wrapper.findAll('button').find(btn => btn.text().includes('已完成'))
      const cancelledButton = wrapper.findAll('button').find(btn => btn.text().includes('已取消'))

      expect(activeButton?.text()).toContain(`(${vm.tabCounts.active})`)
      expect(completedButton?.text()).toContain(`(${vm.tabCounts.completed})`)
      expect(cancelledButton?.text()).toContain(`(${vm.tabCounts.cancelled})`)
    })
  })
})

// Task 17: 單元測試 - Helper Functions

describe('Frame2.vue - Helper Functions', () => {
  describe('formatGuestCount', () => {
    it('should format guest count with all fields', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const result = vm.formatGuestCount({
        adults: 2,
        children: 2,
        infants: 1,
        wheelchairs: 5
      })

      expect(result).toBe('2 2 1 (5)')
    })

    it('should format guest count with adults only', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const result = vm.formatGuestCount({
        adults: 4,
        children: 0,
        infants: 0,
        wheelchairs: 0
      })

      expect(result).toBe('4')
    })

    it('should format guest count with adults and children', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const result = vm.formatGuestCount({
        adults: 3,
        children: 2,
        infants: 0,
        wheelchairs: 0
      })

      expect(result).toBe('3 2')
    })

    it('should format guest count with wheelchairs only', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const result = vm.formatGuestCount({
        adults: 0,
        children: 0,
        infants: 0,
        wheelchairs: 1
      })

      expect(result).toBe('(1)')
    })

    it('should handle zero counts correctly', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const result = vm.formatGuestCount({
        adults: 0,
        children: 0,
        infants: 0,
        wheelchairs: 0
      })

      expect(result).toBe('')
    })
  })

  describe('getTagColor', () => {
    it('should return red color for "預訂" tag', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const color = vm.getTagColor('預訂')
      expect(color).toBe('bg-red-500')
    })

    it('should return red color for "禮遇" tag', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const color = vm.getTagColor('禮遇')
      expect(color).toBe('bg-red-500')
    })

    it('should return gray color for "喚醒" tag', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const color = vm.getTagColor('喚醒')
      expect(color).toBe('bg-gray-600')
    })

    it('should return default gray color for unknown tag', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const color = vm.getTagColor('未知標籤')
      expect(color).toBe('bg-gray-500')
    })

    it('should handle empty string tag', () => {
      const wrapper = mount(Frame2)
      const vm = wrapper.vm as any

      const color = vm.getTagColor('')
      expect(color).toBe('bg-gray-500')
    })
  })
})
