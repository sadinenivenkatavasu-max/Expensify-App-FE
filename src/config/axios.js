import axios from "axios";

export default axios.create({
  baseURL: "https://expensify-app-be1.onrender.com"
});