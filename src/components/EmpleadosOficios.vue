<script setup>
import ServiceEmpleados from "@/services/ServiceEmpleados";
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";

const empleados = ref([]);
const route = useRoute();
let oficio = route.params.oficio;
console.log(oficio);

const loadEmpleados = () => {
  ServiceEmpleados.getEmpleadosOficios(oficio).then((response) => {
    empleados.value = response.data;
  });
};

watch(
  () => route.params.oficio,
  (newOficio) => {
    oficio = newOficio;
    loadEmpleados();
  }
);

onMounted(() => {
  loadEmpleados();
});
</script>
<template>
  <div>
    <h1>Empleados Oficios</h1>
    <table class="table table-warning">
      <thead style="font-weight: bold">
        <tr>
          <td>Apellido</td>
          <td>Oficio</td>
          <td>Salario</td>
          <td>Departamento</td>
        </tr>
      </thead>
      <tbody>
        <tr v-for="emp in empleados" :key="emp">
          <td>{{ emp.apellido }}</td>
          <td>{{ emp.oficio }}</td>
          <td>{{ emp.salario }}</td>
          <td>{{ emp.departamento }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
