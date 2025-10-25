import { createRouter, createWebHistory } from 'vue-router';
import Swiper from './components/views/Swiper.vue';
import Board from './components/views/Board.vue';

const routes = [
    { path: '/', name: 'Swiper', component: Swiper},
    { path: '/board', name: 'Board', component: Board}
]

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;