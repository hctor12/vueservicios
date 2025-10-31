import { createRouter, createWebHistory } from "vue-router";
import CochesComponent from "./components/CochesComponent.vue";
import EmpleadosDetails from "./components/EmpleadosDetails.vue";
import CustomersComponent from "./components/CustomersComponent.vue";
import EmpleadosOficios from "./components/EmpleadosOficios.vue";
import HomeComponent from "./components/HomeComponent.vue";

const rutas = [
  { path: "/", component: HomeComponent },
  { path: "/coches", component: CochesComponent },
  { path: "/empleadosdetails", component: EmpleadosDetails },
  { path: "/customers", component: CustomersComponent },
  { path: "/empleadosoficios/:oficio", component: EmpleadosOficios },
];

const router = createRouter({
  history: createWebHistory(),
  routes: rutas,
});

export default router;
