import { createRouter, createWebHistory } from "vue-router";

import EmployeesPage from "../pages/EmployeesPage.vue";
import RequestsPage from "../pages/RequestsPage.vue";
import ReportsPage from "../pages/ReportsPage.vue";

const routes = [
    {
        path: "/",
        redirect: "/employees"
    },
    {
        path: "/employees",
        component: EmployeesPage
    },
    {
        path: "/requests",
        component: RequestsPage
    },
    {
        path: "/reports",
        component: ReportsPage
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;