<template>

<h1>
Отчёты
</h1>


<div class="report">


<h2>
Количество заявок по статусам
</h2>


<ul>

<li
v-for="item in report.statusCounts"
:key="item.status"
>

{{translateStatus(item.status)}}

:

{{item._count.status}}

</li>

</ul>



<h2>
Просроченные заявки
</h2>


<p>

{{report.overdueCount}}

</p>



<h2>
Выполненные заявки по исполнителям
</h2>


<ul>

<li

v-for="item in report.completedByExecutor"

:key="item.executor"

>

{{item.executor}}

:

{{item.count}}

</li>


</ul>


</div>


</template>



<script setup>


import {
ref,
onMounted
} from "vue";


import api from "../services/api";



const report =
ref({

statusCounts:[],

overdueCount:0,

completedByExecutor:[]

});




const loadReport = async()=>{


const response =
await api.get("/reports");


report.value =
response.data;


};



const translateStatus=(status)=>{


const map={

NEW:"Новая",

IN_PROGRESS:"В работе",

COMPLETED:"Выполнена"

};


return map[status] || status;


};



onMounted(loadReport);



</script>



<style scoped>


.report{

background:white;

padding:20px;

border-radius:8px;

}


h2{

margin-top:25px;

}


li{

margin:8px;

}


</style>