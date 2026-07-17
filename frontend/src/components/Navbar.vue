<template>

<nav class="navbar">

    <h2>Учёт заявок сотрудников</h2>

    <div class="links">

        <router-link to="/employees">
            Сотрудники
        </router-link>

        <router-link to="/requests">
            Заявки
        </router-link>

        <router-link to="/reports">
            Отчёты
        </router-link>

    </div>

</nav>

</template>

<style scoped>

.navbar{

    background:#1976d2;

    color:white;

    padding:20px;

    display:flex;

    justify-content:space-between;

    align-items:center;

}

.links{

    display:flex;

    gap:20px;

}

.links a{

    color:white;

    text-decoration:none;

    font-weight:bold;

}

.links a.router-link-active{

    text-decoration:underline;

}

</style>