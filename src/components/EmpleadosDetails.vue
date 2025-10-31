<script setup>
import ServiceEmpleados from "@/services/ServiceEmpleados";
import { onMounted, ref } from "vue";
const empleados = ref([]);
const idEmpleado = ref(0);
const empleado = ref(null);

const loadEmpleados = () => {
  ServiceEmpleados.getEmpleados().then((response) => {
    empleados.value = response.data;
  });
};

const findEmpleado = () => {
  ServiceEmpleados.getEmpleado(idEmpleado.value).then((response) => {
    empleado.value = response.data;
  });
};

onMounted(() => {
  loadEmpleados();
});
</script>
<template>
  <div class="container-fluid">
    <h1>Empleados details</h1>
    <select class="form-control" v-model="idEmpleado">
      <option :value="e.idEmpleado" v-for="e in empleados" :key="e">
        {{ e.apellido }}
      </option>
    </select>
    <button class="btn btn-primary mt-2" @click="findEmpleado">Detalles</button>
    <div v-if="empleado != null" class="mt-4">
      <h1>{{ empleado.apellido }}</h1>
      <p>
        <span style="font-weight: bold">Oficio:</span> {{ empleado.oficio }}
      </p>
      <p>
        <span style="font-weight: bold">Salario:</span> {{ empleado.salario }}
      </p>
      <p>
        <span style="font-weight: bold">Departamento:</span>
        {{ empleado.departamento }}
      </p>
    </div>
  </div>
</template>
