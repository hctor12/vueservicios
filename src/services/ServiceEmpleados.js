import Global from "@/Global";
import axios from "axios";

export default {
  getEmpleadosOficios(oficio) {
    let request = "api/Empleados/EmpleadosOficio/" + oficio;
    return axios.get(Global.apiEmpleados + request);
  },

  getEmpleados() {
    let request = "api/Empleados/";
    return axios.get(Global.apiEmpleados + request);
  },

  getEmpleado(idEmpleado) {
    let request = "api/Empleados/" + idEmpleado;
    return axios.get(Global.apiEmpleados + request);
  },
};
