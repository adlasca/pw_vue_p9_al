!<template>
    <div>
        <h1>VEHICULOS</h1>
    </div>
    <table>
        <tr>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Chasis</th>
            <th>Fecha de Fabricacion</th>
            <th>Fecha de Matrícula</th>
        </tr>
    </table>
</template>

<script>
export default {
    data: () => ({
        vehiculos: [
            {
                marca: "Toyota",
                modelo: "Corolla",
                chasis: "ABC123456789",
                fechaFabricacion: "2020-01-01",
                fechaMatricula: "2020-02-01"
            },
            {
                marca: "Honda",
                modelo: "Civic",
                chasis: "DEF987654321",
                fechaFabricacion: "2019-05-15",
                fechaMatricula: "2019-06-20"
            }
        ]
    }),
    mounted() {
        // Aquí podrías cargar los vehículos desde una API o servicio
    }
}
</script>

<style scoped>

</style>