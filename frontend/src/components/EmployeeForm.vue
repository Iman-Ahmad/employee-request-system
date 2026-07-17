<template>

<div class="form">

    <h2>Добавить сотрудника</h2>


    <input
        v-model="employee.fullName"
        placeholder="ФИО"
    />


    <input
        v-model="employee.position"
        placeholder="Должность"
    />


    <input
        v-model="employee.departmentId"
        placeholder="ID подразделения"
        type="number"
    />


    <button @click="createEmployee">
        Добавить
    </button>


</div>

</template>


<script setup>

import { reactive } from "vue";

import api from "../services/api";


const emit = defineEmits([
    "created"
]);


const employee = reactive({

    fullName:"",
    position:"",
    departmentId:null

});


const createEmployee = async()=>{


    await api.post(
        "/employees",
        employee
    );


    employee.fullName="";
    employee.position="";
    employee.departmentId=null;


    emit("created");


};


</script>


<style scoped>

.form{

    background:white;

    padding:20px;

    margin-bottom:20px;

    border-radius:8px;

}


input{

    display:block;

    width:300px;

    padding:8px;

    margin:10px 0;

}


button{

    padding:10px 20px;

    cursor:pointer;

}

</style>