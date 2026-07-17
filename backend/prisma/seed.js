const prisma = require("../src/prisma/client");


async function main(){


console.log("Checking departments...");


// create departments if missing

let department =
await prisma.department.findFirst();


if(!department){


department =
await prisma.department.create({

data:{
name:"IT"
}

});


}


console.log(
"Using department:",
department.id
);



console.log("Creating employees...");



const employees=[];


for(let i=1;i<=100;i++){


const employee =
await prisma.employee.create({

data:{

fullName:
`Тестовый сотрудник ${i}`,

position:
"Разработчик",

departmentId:
department.id

}

});


employees.push(employee);


}



console.log(
"Employees created:",
employees.length
);



console.log("Creating requests...");



const requests=[];



for(let i=1;i<=10000;i++){


const executor =
employees[
Math.floor(
Math.random()*employees.length
)
];



let status;



if(i%3===0){

status="IN_PROGRESS";

}
else if(i%3===1){

status="COMPLETED";

}
else{

status="NEW";

}




requests.push({

number:
`AUTO-${Date.now()}-${i}`,

description:
"Автоматическая тестовая заявка",


deadline:
new Date(
Date.now()
-
Math.floor(
Math.random()*10000000000
)
),


status,


authorId:
employees[0].id,


executorId:
executor.id


});


}



await prisma.request.createMany({

data:requests

});



console.log(
"Requests created:",
requests.length
);


}



main()

.then(()=>{

console.log("SEED FINISHED");

process.exit(0);

})

.catch(error=>{

console.error(error);

process.exit(1);

});