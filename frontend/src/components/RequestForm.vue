<template>

<div class="form">

<h2>Создать заявку</h2>


<input
v-model="request.number"
placeholder="Номер заявки"
/>


<textarea
v-model="request.description"
placeholder="Описание"
/>


<label>
Автор:
</label>

<select v-model="request.authorId">

<option
v-for="employee in employees"
:key="employee.id"
:value="employee.id"
>

{{employee.fullName}}

</option>

</select>



<label>
Исполнитель:
</label>

<select v-model="request.executorId">

<option
v-for="employee in employees"
:key="employee.id"
:value="employee.id"
>

{{employee.fullName}}

</option>

</select>



<label>
Срок выполнения:
</label>

<input
type="date"
v-model="request.deadline"
/>



<button @click="createRequest">

Создать

</button>


</div>


</template>


<script setup>

import { reactive } from "vue";

import api from "../services/api";


defineProps({

employees:Array

});


const emit = defineEmits([
"created"
]);



const request = reactive({

number:"",
description:"",
authorId:null,
executorId:null,
deadline:""

});



const createRequest = async()=>{


await api.post(
"/requests",
request
);



request.number="";
request.description="";
request.authorId=null;
request.executorId=null;
request.deadline="";


emit("created");


};


</script>


<style scoped>

.form{

background:white;
padding:20px;
margin-bottom:20px;

}


input,
textarea,
select{

display:block;

width:300px;

padding:8px;

margin:10px 0;

}


textarea{

height:80px;

}


button{

padding:10px 20px;

cursor:pointer;

}

</style>