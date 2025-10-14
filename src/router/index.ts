import { createRouter, createWebHistory } from 'vue-router'
import Playground from '@/views/Playground.vue'
import Overlay from '@/views/Overlay.vue'
import FramePlay from '@/views/FramePlay.vue'
import Frame2 from '@/samples/Frame2.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/playground' },
    { path: '/playground', component: Playground },
    { path: '/frame', component: FramePlay },
    { path: '/frame2', component: Frame2 },
    { path: '/overlay', component: Overlay }
  ],
})

export default router
