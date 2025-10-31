<!-- Home para probar el service -->
<script setup>
import ServiceEjemplo from "@/services/ServiceEjemplo.js";
import { ref } from "vue";
const nombre = ref("Héctor");
const saludo = ref("");
const generarSaludo = () => {
  saludo.value = ServiceEjemplo.getSaludo(nombre.value);
};
generarSaludo();
</script>
<template>
  <div class="container-fluid">
    <h1>Home Component</h1>
    <h2>{{ saludo }}</h2>
  </div>
</template>
