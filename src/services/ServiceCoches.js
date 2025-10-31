import Global from "@/Global";
import axios from "axios";

export default {
  getCoches() {
    return axios.get(Global.apiCoches);
  },
};
