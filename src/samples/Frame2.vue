<template>
  <div class="flex flex-col w-full min-h-screen bg-white font-sans">
    <!-- Task 6: Header -->
    <header
      class="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-gray-200">
      <button
        class="flex items-center gap-2 px-4 py-2 bg-[#2877EE] text-white rounded hover:bg-blue-600 transition-colors w-full sm:w-auto justify-center">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span class="text-sm font-medium">新增</span>
      </button>

      <div class="relative flex-1 w-full sm:max-w-md">
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input v-model.trim="searchQuery" type="text" placeholder="輸入姓名/卡號/手機/E-mail"
          class="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
    </header>

    <main class="flex flex-col flex-1">
      <!-- Task 7: Tab Navigation -->
      <nav class="flex gap-4 sm:gap-6 px-4 sm:px-6 pt-4 border-b border-gray-200 overflow-x-auto">
        <button @click="activeTab = 'active'"
          :class="['pb-2 text-sm font-medium transition-colors relative whitespace-nowrap', activeTab === 'active' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900']">
          有效({{ tabCounts.active }})
          <span v-if="activeTab === 'active'" class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></span>
        </button>
        <button @click="activeTab = 'completed'"
          :class="['pb-2 text-sm font-medium transition-colors relative whitespace-nowrap', activeTab === 'completed' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900']">
          已完成({{ tabCounts.completed }})
          <span v-if="activeTab === 'completed'" class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></span>
        </button>
        <button @click="activeTab = 'cancelled'"
          :class="['pb-2 text-sm font-medium transition-colors relative whitespace-nowrap', activeTab === 'cancelled' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900']">
          已取消({{ tabCounts.cancelled }})
          <span v-if="activeTab === 'cancelled'" class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></span>
        </button>
      </nav>

      <!-- Task 8: Filter Bar -->
      <section class="flex items-center justify-between px-4 sm:px-6 py-3 bg-gray-50">
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span class="text-xs sm:text-sm text-gray-700">只看未排桌 (2)</span>
        </div>

        <button @click="showOnlyUnassigned = !showOnlyUnassigned"
          class="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-gray-200 transition-colors">
          <span class="text-xs sm:text-sm text-gray-700">{{ showOnlyUnassigned ? 'ON' : 'OFF' }}</span>
          <div
            :class="['w-10 h-5 rounded-full relative transition-colors', showOnlyUnassigned ? 'bg-blue-500' : 'bg-gray-300']">
            <div
              :class="['absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform', showOnlyUnassigned ? 'left-5' : 'left-0.5']">
            </div>
          </div>
        </button>
      </section>

      <!-- Task 9: Date Separator -->
      <section class="px-4 sm:px-6 py-2 bg-gray-100">
        <div class="flex items-center justify-between text-xs">
          <span class="text-gray-600">02/15 01:00</span>
          <div class="flex items-center gap-2">
            <span class="text-gray-600">6 條清3</span>
            <button class="px-2 py-1 text-green-600 bg-green-50 rounded hover:bg-green-100 transition-colors">可確正
              2</button>
          </div>
        </div>
      </section>

      <!-- Task 10-13: Reservation List with Responsive Design -->
      <section class="flex-1 overflow-y-auto">
        <article v-for="(reservation, index) in filteredReservations" :key="reservation.id"
          :class="['flex flex-col lg:flex-row gap-2 lg:gap-4 px-4 sm:px-6 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors relative', index % 2 === 0 ? 'bg-blue-50/30' : 'bg-white', reservation.isLateCancel && 'bg-green-50']">
          <div class="flex items-start gap-2 lg:flex-col lg:gap-1 min-w-[60px]">
            <span class="text-sm sm:text-base font-medium text-gray-900">{{ reservation.time }}</span>
            <div class="flex gap-1">
              <span v-for="tag in reservation.tags" :key="tag"
                :class="['px-2 py-0.5 text-xs text-white rounded', getTagColor(tag)]">{{ tag }}</span>
            </div>
          </div>

          <div class="flex flex-col gap-1 flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-sm font-medium text-gray-900">{{ reservation.customerName }}</span>
              <svg class="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <svg class="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              <svg class="w-4 h-4 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <div class="flex items-center gap-2 text-xs text-gray-600 flex-wrap">
              <svg class="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span class="break-all">{{ reservation.tables.join(', ') || '未排桌' }}</span>
              <span class="text-gray-400">(RV-00000001)</span>
            </div>

            <div class="flex items-center gap-2 flex-wrap">
              <span v-for="table in reservation.tableInfo.split(' ').filter(t => t)" :key="table"
                class="px-2 py-0.5 bg-gray-200 text-xs text-gray-700 rounded">{{ table }}</span>
              <svg v-if="reservation.hasLock" class="w-4 h-4 text-gray-600 flex-shrink-0" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>

            <span class="text-xs text-gray-500">卡號：{{ reservation.cardNumber }}</span>
          </div>

          <div class="flex items-start lg:items-center min-w-[140px]">
            <span class="text-xs sm:text-sm text-gray-700">{{ reservation.phone }}</span>
          </div>

          <div class="flex items-center gap-2 min-w-[120px]">
            <svg class="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span class="text-xs sm:text-sm text-blue-600">{{ formatGuestCount(reservation.guestCount) }}</span>
          </div>

          <div class="flex flex-col gap-1 flex-1 min-w-0">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span class="text-xs sm:text-sm text-gray-700 truncate lg:text-clip">{{ reservation.notes }}</span>
            </div>

            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-xs sm:text-sm text-yellow-600 font-medium">${{ reservation.amount.toLocaleString() }}
                未付</span>
            </div>

            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span class="text-xs sm:text-sm text-gray-700">{{ reservation.date }}</span>
            </div>
          </div>

          <div class="flex items-center gap-2 lg:ml-auto">
            <button v-if="reservation.isLateCancel"
              class="p-2 text-green-600 hover:bg-green-100 rounded transition-colors" aria-label="Confirm">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </button>
            <button class="p-2 text-gray-400 hover:bg-gray-100 rounded transition-colors" aria-label="More options">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>

          <div v-if="reservation.isLateCancel"
            class="absolute right-0 top-1/2 -translate-y-1/2 px-3 py-6 bg-green-500 text-white text-xs font-medium hidden lg:block">
            {{ reservation.lateCancelTime }}
          </div>
        </article>

        <div v-if="filteredReservations.length === 0" class="flex items-center justify-center py-12">
          <p class="text-gray-500 text-sm">無符合的訂位</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Task 1: TypeScript 型別定義
type ReservationStatus = 'active' | 'completed' | 'cancelled'
type TabType = 'active' | 'completed' | 'cancelled'

interface Reservation {
  id: string
  time: string
  date: string
  customerName: string
  phone: string
  guestCount: {
    adults: number
    children: number
    infants: number
    wheelchairs: number
  }
  tables: string[]
  tableInfo: string
  tags: string[]
  amount: number
  notes: string
  status: ReservationStatus
  hasLock: boolean
  isLateCancel?: boolean
  lateCancelTime?: string
  cardNumber?: string
}

interface TabCounts {
  active: number
  completed: number
  cancelled: number
}

// Task 2: 初始化 Reactive State
const activeTab = ref<TabType>('active')
const searchQuery = ref<string>('')
const showOnlyUnassigned = ref<boolean>(false)

const reservations = ref<Reservation[]>([
  {
    id: '1',
    time: '11:30',
    date: '2025/03/11',
    customerName: '釋德安',
    phone: '+886920111555',
    guestCount: { adults: 2, children: 2, infants: 1, wheelchairs: 5 },
    tables: ['A00609', 'A00610', 'A00611'],
    tableInfo: 'A01 A02',
    tags: ['預訂'],
    amount: 3600,
    notes: '慶生需要，用餐完必須請服慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生慶生需要，用餐完必須請服生',
    status: 'active',
    hasLock: true,
    cardNumber: 'CRM1234567890'
  },
  {
    id: '2',
    time: '11:30',
    date: '2025/03/11',
    customerName: '釋德安',
    phone: '+886920111555',
    guestCount: { adults: 2, children: 2, infants: 1, wheelchairs: 5 },
    tables: ['A00609', 'A00610', 'A00611'],
    tableInfo: 'A01 A02',
    tags: ['禮遇'],
    amount: 3600,
    notes: '慶生需要，用餐完必須請服生…',
    status: 'active',
    hasLock: true,
    cardNumber: 'CRM1234567890'
  },
  {
    id: '3',
    time: '01:30',
    date: '2025/03/11',
    customerName: '釋德安',
    phone: '+886920111555',
    guestCount: { adults: 2, children: 2, infants: 1, wheelchairs: 5 },
    tables: ['A00609', 'A00610', 'A00611'],
    tableInfo: 'A01 A02',
    tags: ['喚醒'],
    amount: 3600,
    notes: '慶生需要，用餐完必須請服生…',
    status: 'active',
    hasLock: true,
    cardNumber: 'CRM1234567890'
  },
  {
    id: '4',
    time: '01:30',
    date: '2025/03/11',
    customerName: '釋德安',
    phone: '+886920111555',
    guestCount: { adults: 2, children: 2, infants: 1, wheelchairs: 5 },
    tables: ['A00609', 'A00610', 'A00611'],
    tableInfo: 'A01 A02',
    tags: ['喚醒'],
    amount: 3600,
    notes: '慶生需要，用餐完必須請服生…',
    status: 'active',
    hasLock: true,
    isLateCancel: true,
    lateCancelTime: '11:10',
    cardNumber: 'CRM1234567890'
  },
  {
    id: '5',
    time: '14:00',
    date: '2025/03/11',
    customerName: '王小明',
    phone: '+886912345678',
    guestCount: { adults: 4, children: 0, infants: 0, wheelchairs: 0 },
    tables: [],
    tableInfo: '',
    tags: ['預訂'],
    amount: 5200,
    notes: '需要靠窗座位',
    status: 'completed',
    hasLock: false,
    cardNumber: 'CRM9876543210'
  },
  {
    id: '6',
    time: '18:00',
    date: '2025/03/10',
    customerName: '李美麗',
    phone: '+886987654321',
    guestCount: { adults: 2, children: 1, infants: 0, wheelchairs: 1 },
    tables: [],
    tableInfo: '',
    tags: [],
    amount: 2800,
    notes: '客戶臨時取消',
    status: 'cancelled',
    hasLock: false,
    cardNumber: 'CRM1111222233'
  }
])

// Task 3: filteredReservations Computed
const filteredReservations = computed<Reservation[]>(() => {
  return reservations.value
    .filter(r => r.status === activeTab.value)
    .filter(r => {
      if (!searchQuery.value) return true
      const query = searchQuery.value.toLowerCase()
      return (
        r.customerName.toLowerCase().includes(query) ||
        r.phone.includes(query) ||
        r.cardNumber?.toLowerCase().includes(query)
      )
    })
    .filter(r => {
      if (!showOnlyUnassigned.value) return true
      return r.tables.length === 0
    })
})

// Task 4: tabCounts Computed
const tabCounts = computed<TabCounts>(() => ({
  active: reservations.value.filter(r => r.status === 'active').length,
  completed: reservations.value.filter(r => r.status === 'completed').length,
  cancelled: reservations.value.filter(r => r.status === 'cancelled').length
}))

// Task 5: Helper Functions
const formatGuestCount = (count: Reservation['guestCount']): string => {
  const parts: string[] = []
  if (count.adults) parts.push(`${count.adults}`)
  if (count.children) parts.push(`${count.children}`)
  if (count.infants) parts.push(`${count.infants}`)
  if (count.wheelchairs) parts.push(`(${count.wheelchairs})`)
  return parts.join(' ')
}

const getTagColor = (tag: string): string => {
  const colorMap: Record<string, string> = {
    '預訂': 'bg-red-500',
    '禮遇': 'bg-red-500',
    '喚醒': 'bg-gray-600'
  }
  return colorMap[tag] || 'bg-gray-500'
}
</script>

<style scoped>
/* Task 15: Scrollbar 客製化 */
section::-webkit-scrollbar {
  width: 8px;
}

section::-webkit-scrollbar-track {
  background: #f1f1f1;
}

section::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

section::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
