<script setup>
import ServiceCoches from "@/services/ServiceCoches";
import { onMounted, ref } from "vue";

const coches = ref([]);

const loadCoches = () => {
  ServiceCoches.getCoches().then((response) => {
    coches.value = response.data;
  });
};

onMounted(() => {
  loadCoches();
});
</script>
<template>
  <div>
    <h1 class="text-center my-4">Api Coches</h1>
    <div
      style="
        display: flex;
        flex-wrap: wrap;
        column-gap: 10px;
        justify-content: center;
      "
    >
      <div v-for="car in coches" :key="car">
        <h3 style="color: blue">{{ car.marca }} {{ car.modelo }}</h3>
        <p>
          <span style="font-weight: bold">Driver:</span> {{ car.conductor }}
        </p>
        <img :src="car.imagen" style="width: 150px; height: 150px" />
      </div>
    </div>
  </div>
</template>
