<template>

    <Navbar />

    <div class="container">

        <router-view />

    </div>

</template>

<script setup>

import Navbar from "./components/Navbar.vue";

</script>

<style>

body{

    margin:0;

    font-family:Arial, Helvetica, sans-serif;

    background:#f5f5f5;

}

.container{

    padding:30px;

}

</style>