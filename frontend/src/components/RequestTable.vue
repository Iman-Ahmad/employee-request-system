<template>

<table class="request-table">

<thead>

<tr>

<th>Номер</th>
<th>Описание</th>
<th>Автор</th>
<th>Исполнитель</th>
<th>Срок</th>
<th>Статус</th>
<th>Действие</th>

</tr>

</thead>


<tbody>

<tr
v-for="request in requests"
:key="request.id"
>

<td>
{{request.number}}
</td>


<td>
{{request.description}}
</td>


<td>
{{request.author.fullName}}
</td>


<td>

<select
:value="request.executorId"
@change="changeExecutor(
    request.id,
    $event.target.value
)"
>

<option
v-for="employee in employees"
:key="employee.id"
:value="employee.id"
>

{{employee.fullName}}

</option>


</select>

</td>


<td>
{{formatDate(request.deadline)}}
</td>


<td>
{{request.status}}
</td>


<td>


<button
v-if="request.status === 'NEW'"
@click="changeStatus(request.id,'IN_PROGRESS')"
>

В работу

</button>



<button
v-if="request.status === 'IN_PROGRESS'"
@click="changeStatus(request.id,'COMPLETED')"
>

Завершить

</button>


</td>


</tr>

</tbody>

</table>

</template>


<script setup>


import api from "../services/api";


const props = defineProps({

requests:Array,

employees:Array

});


const emit = defineEmits([
"updated"
]);



const formatDate=(date)=>{

return new Date(date)
.toLocaleDateString("ru-RU");

};



const changeStatus = async(id,status)=>{


try{


await api.patch(
`/requests/${id}/status`,
{
status
}
);



emit("updated");



}catch(error){


alert(
error.response?.data?.message
||
"Ошибка изменения статуса"
);


}


};

const changeExecutor = async(id, executorId)=>{


try{


await api.patch(

`/requests/${id}/executor`,

{
executorId:Number(executorId)
}

);


emit("updated");


}
catch(error){


alert(

error.response?.data?.message
||
"Ошибка изменения исполнителя"

);


}


};

</script>


<style scoped>

.request-table{

width:100%;
border-collapse:collapse;
background:white;

}


th,td{

border:1px solid #ddd;
padding:10px;

}


th{

background:#1976d2;
color:white;

}

</style>