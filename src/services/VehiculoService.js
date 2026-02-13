import axios from "axios";

const URL = "http://localhost:8082/vehiculo/api/v1.0/";
const TOKEN = localStorage.getItem("token");
const consultarTodos = async () => {
  const data = axios
    .get(URL, { headers: { Authorization: `Bearer ${TOKEN}` } })
    .then((r) => r.data);
  return data;
}

const crearVehiculo = async (body) => {
  const data = axios
    .post(URL, body, { headers: { Authorization: `Bearer ${TOKEN}` } })
    .then((r) => r.data);
  return data;
}

const borrarVehiculo = async (id) => {
  axios
    .delete(`${URL}/${id}`, { headers: { Authorization: `Bearer ${TOKEN}` } })
    .then((r) => r.data);
}

export const consultarTodosFachada = async () => {
  return await consultarTodos();
}

export const crearVehiculoFachada = async (body) => {
  return await crearVehiculo(body);
}

export const borrarVehiculoFachada = async (id) => {
  return await borrarVehiculo(id);
}

