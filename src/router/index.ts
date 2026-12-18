import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from "@/stores/authStore";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/home",
    },
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/admin/LoginView.vue"),
    },
    {
      path: "/home",
      name: "home",
      component: () => import("@/views/landing/HomeView.vue"),
    },
    {
      path: "/admin",
      component: () => import("@/layouts/AdminLayout.vue"),
      meta: { requiresAuth: true },
      children: [
        { path: "", redirect: "/admin/estudiantes" },
        {
          path: "formulario",
          name: "formulario",
          component: () => import("@/views/admin/FormularioView.vue"),
          meta: { title: "Formulario" },
        },
        {
          path: "aspirantes",
          name: "aspirantes",
          component: () => import("@/views/admin/AspirantesView.vue"),
          meta: { title: "Aspirantes" },
        },
        {
          path: "entrevistas",
          name: "entrevistas",
          component: () => import("@/views/admin/EntrevistasView.vue"),
          meta: { title: "Entrevistas" },
        },
        {
          path: "estudiantes",
          name: "estudiantes",
          component: () => import("@/views/EstudiantesView.vue"),
          meta: { title: "Estudiantes" },
        },
        {
          path: "matriculas",
          name: "matriculas",
          component: () => import("@/views/MatriculasView.vue"),
          meta: { title: "Matrículas" },
        },
        {
          path: "exalumnos",
          name: "exalumnos",
          component: () => import("@/views/admin/ExalumnosView.vue"),
          meta: { title: "Exalumnos" },
        },
        {
          path: "crear-cuenta",
          name: "register",
          component: () => import("@/views/admin/RegisterView.vue"),
          meta: { title: "Crear cuenta" },
        },
      ],
    },
    { path: "/:pathMatch(.*)*", redirect: "/login" },
    {
      path: "/admisiones",
      name: "admissions",
      component: () => import("@/views/admmissions/AdmissionsView.vue"),
      meta: { requiresAuth: false, title: "Admissions" },
    },
    {
      path: "/inscripciones-matricula",
      name: "enrollment",
      component: () => import("@/views/admmissions/EnrollmentView.vue"),
      meta: { requiresAuth: false, title: "Enrollment" },
    },
    {
      path: "/talleres",
      name: "workshop",
      component: () => import("@/views/landing/WorkshopView.vue"),
      meta: { requiresAuth: false, title: "Workshops" },
    },
    {
      path: "/la-granja",
      name: "the-farm",
      component: () => import("@/views/landing/TheFarm.View.vue"),
      meta: { requiresAuth: false, title: "Farm" },
    },
    {
      path: "/sobre-nosotros",
      name: "about-us",
      component: () => import("@/views/landing/AboutUsView.vue"),
      meta: { requiresAuth: false, title: "AboutUs" },
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return { el: to.hash }
    }

    return { top: 0 }
  },
});

router.afterEach((to) => {
  const title = to.meta.title
  document.title = typeof title === 'string' ? `${title} | Semillas Escuela Taller` : 'Semillas Escuela Taller'
})

router.beforeEach((to) => {
  const authStore = useAuthStore();
  if (to.matched.some((route) => route.meta.requiresAuth) && !authStore.isAuthenticated)
    return { path: "/login", query: { redirect: to.fullPath } };
  if (to.path === "/login" && authStore.isAuthenticated)
    return { path: "/admin/estudiantes" };
  return true;
});

export default router
