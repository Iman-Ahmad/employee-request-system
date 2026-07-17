<template>

<div class="filters">


<select v-model="filters.status">

<option value="">
Все статусы
</option>

<option value="NEW">
Новая
</option>

<option value="IN_PROGRESS">
В работе
</option>

<option value="COMPLETED">
Выполнена
</option>


</select>



<select v-model="filters.executorId">


<option value="">
Все исполнители
</option>


<option

v-for="employee in employees"

:key="employee.id"

:value="employee.id"

>

{{employee.fullName}}

</option>


</select>



<label>

<input

type="checkbox"

v-model="filters.overdue"

/>

Только просроченные

</label>



<button @click="apply">

Применить

</button>


</div>

</template>



<script setup>


import {reactive} from "vue";


const props = defineProps({

employees:Array

});


const emit = defineEmits([

"filter"

]);



const filters=reactive({

status:"",

executorId:"",

overdue:false

});



const apply=()=>{


emit(
"filter",
filters
);


};


</script>