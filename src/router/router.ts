import { createRouter, createWebHistory } from "vue-router";
import ListView from "../view/ListView.vue";
import Detail from "../view/Detail.vue";

const routes = [
    {
        path:"/",
        name: "List",
        component: ListView
    },
    {
        path: "/:articleId",
        name: "Detalle",
        component: Detail
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;


