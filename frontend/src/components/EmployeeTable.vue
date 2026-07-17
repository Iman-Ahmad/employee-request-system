<template>
  <table class="employee-table">
    <thead>
      <tr>
        <th>ФИО</th>
        <th>Должность</th>
        <th>Подразделение</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="employee in employees" :key="employee.id">
        <td>{{ employee.fullName }}</td>
        <td>{{ employee.position }}</td>
        <td>{{ employee.department.name }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  employees: Array
});
</script>

<style scoped>

.employee-table{
    width:100%;
    border-collapse:collapse;
    margin-top:20px;
}

.employee-table th,
.employee-table td{

    border:1px solid #ddd;
    padding:10px;
}

.employee-table th{

    background:#1976d2;
    color:white;
}

</style>