<template>


<h1>
Заявки
</h1>



<RequestForm

:employees="employees"

@created="loadRequests"

/>

<RequestFilters

:employees="employees"

@filter="applyFilter"

/>

<RequestTable

:requests="requests"

:employees="employees"

@updated="loadRequests"

/>


</template>



<script setup>


import {ref,onMounted} from "vue";


import api from "../services/api";


import RequestTable
from "../components/RequestTable.vue";


import RequestForm
from "../components/RequestForm.vue";

import RequestFilters
from "../components/RequestFilters.vue";

const requests=ref([]);

const employees=ref([]);



const loadRequests=async()=>{


const response=
await api.get("/requests");


requests.value=
response.data;


};



const loadEmployees=async()=>{


const response=
await api.get("/employees");


employees.value=
response.data;


};



onMounted(()=>{

loadRequests();

loadEmployees();

});

const applyFilter = async(filters)=>{


const response =
await api.get(
"/requests",
{
params:filters
}
);


requests.value =
response.data;


};

</script>