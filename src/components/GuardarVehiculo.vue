<template>
  <div id="ingresar">
    <h1>VEHICULO</h1>
    <label for="token">Token</label>
    <input type="text" v-model="form.token" />
    <label for="Marca">Marca</label>
    <input type="text" v-model="form.marca" />
    <label for="Modelo">Modelo</label>
    <input type="text" v-model="form.modelo" />
    <label for="Chasis">Chasis</label>
    <input type="text" v-model="form.chasis" />
    <label for="Fecha de Fabricacion">Fecha de Fabricacion</label>
    <input type="date" v-model="form.fechaFabricacion" />
    <label for="Fecha de Matrícula">Fecha de Matrícula</label>
    <input type="date" v-model="form.fechaMatricula" />
    <button @click="guardar">Guardar</button>
  </div>
</template>

<script>
import { crearVehiculoFachada } from "../services/VehiculoService.js";
export default {
  data: () => ({
    form: {
      token: "",
      marca: "",
      modelo: "",
      chasis: "",
      fechaFabricacion: "",
      fechaMatricula: "",
    },
  }),
  methods: {
    async guardar() {
      const obj = {
        token: this.form.token,
        marca: this.form.marca,
        modelo: this.form.modelo,
        chasis: this.form.chasis,
        fechaFabricacion: this.form.fechaFabricacion,
        fechaMatricula: this.form.fechaMatricula,
      };
      await crearVehiculoFachada(obj);
    },
  },
};
</script>

<style scoped>
#ingresar {
  display: flex;
  flex-direction: column;
  width: 300px;
  justify-content: start    ;
  color: rgb(52, 125, 167);
  padding: left 20px;
}

input {
  border: 2px solid #000;
  border-radius: 4px;
    padding: 8px;
}
</style>