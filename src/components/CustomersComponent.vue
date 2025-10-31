<script setup>
import Global from "@/Global";
import axios from "axios";
import { onMounted, ref } from "vue";
const customers = ref([]);
const url = Global.apiNorthwind;
let id = ref(null);
let customer = ref(null);

const loadCustomers = () => {
  let request = "Customers";
  axios.get(url + request).then((response) => {
    customers.value = response.data.value;
  });
};

const buscarCustomer = () => {
  customers.value.forEach((cust) => {
    cust.CustomerID === id.value && (customer.value = cust);
  });
};

const resetTabla = () => {
  id.value = null;
  customer.value = null;
};

onMounted(() => {
  loadCustomers();
});
</script>
<template>
  <div style="display: flex; flex-direction: column; justify-content: center">
    <h1>Customers</h1>
    <div>
      <label>Introduzca ID </label>
      <input type="text" v-model="id" class="form-control" />
      <button @click="buscarCustomer">Buscar Cliente</button>
      <button @click="resetTabla">Reset</button>
    </div>
    <table border="1" style="margin-top: 20px">
      <thead style="font-weight: bold">
        <tr>
          <td>ID</td>
          <td>Nombre</td>
          <td>Compañía</td>
        </tr>
      </thead>
      <tbody>
        <tr v-if="customer">
          <td>{{ customer.CustomerID }}</td>
          <td>{{ customer.ContactName }}</td>
          <td>{{ customer.CompanyName }}</td>
        </tr>
        <tr v-else v-for="cust in customers" :key="cust">
          <td>{{ cust.CustomerID }}</td>
          <td>{{ cust.ContactName }}</td>
          <td>{{ cust.CompanyName }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
