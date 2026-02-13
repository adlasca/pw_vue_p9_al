<template>
  <div>
    <h1>TOKEN</h1>
  </div>
  <div id="menu">
    <label for="usuario">Usuario</label>
    <input type="text" />
    <label for="password">Password</label>
    <input type="text" />
    <label for="rol">Rol</label>
    <input type="text" />
    <label for="token">Token</label>
    <input type="text" />
  </div>
</template>

<script>
import {} from "../services/AuthService.js";
export default {};
</script>

<style>

#menu label {
  justify-self: start;
}
#menu {
  display: flex;
  flex-direction: column;
  width: 300px;
}

</style>