<template>

<h1>Сотрудники</h1>


<EmployeeForm
    @created="loadEmployees"
/>


<EmployeeTable
    :employees="employees"
/>


</template>


<script setup>


import {ref,onMounted} from "vue";


import api from "../services/api";


import EmployeeTable
from "../components/EmployeeTable.vue";


import EmployeeForm
from "../components/EmployeeForm.vue";



const employees = ref([]);



const loadEmployees = async()=>{


    const response =
        await api.get("/employees");


    employees.value =
        response.data;


};



onMounted(loadEmployees);


</script>