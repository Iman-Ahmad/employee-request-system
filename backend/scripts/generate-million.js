const prisma = require("../src/prisma/client");


const TOTAL_EMPLOYEES = 1000;
const TOTAL_REQUESTS = 1000000;

const REQUEST_BATCH_SIZE = 10000;



async function createEmployees(){


    const count =
        await prisma.employee.count();


    console.log(
        "Existing employees:",
        count
    );


    const employees = [];


    if(count >= TOTAL_EMPLOYEES){

        return await prisma.employee.findMany({
            take: TOTAL_EMPLOYEES
        });

    }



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



    for(
        let i=count+1;
        i<=TOTAL_EMPLOYEES;
        i++
    ){


        employees.push({

            fullName:
            `Тестовый сотрудник ${i}`,

            position:
            "Разработчик",

            departmentId:
            department.id

        });


    }



    await prisma.employee.createMany({

        data:employees

    });



    return await prisma.employee.findMany({

        take:TOTAL_EMPLOYEES

    });


}




async function createRequests(employees){


    console.log(
        "Creating requests..."
    );



    let created = 0;



    while(created < TOTAL_REQUESTS){


        const batch=[];



        const size =
        Math.min(
            REQUEST_BATCH_SIZE,
            TOTAL_REQUESTS-created
        );



        for(
            let i=0;
            i<size;
            i++
        ){


            const executor =
            employees[
                Math.floor(
                    Math.random()
                    *
                    employees.length
                )
            ];



            let status;


            const random =
            Math.random();



            if(random < 0.33){

                status="NEW";

            }
            else if(random < 0.66){

                status="IN_PROGRESS";

            }
            else{

                status="COMPLETED";

            }




            batch.push({

                number:
                `LOAD-${created+i+1}-${Date.now()}`,

                description:
                "Тестовая заявка для проверки производительности",


                deadline:
                new Date(
                    Date.now()
                    -
                    Math.floor(
                        Math.random()
                        *
                        10000000000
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

            data:batch

        });



        created += size;



        console.log(
            `${created}/${TOTAL_REQUESTS}`
        );


    }


}



async function main(){


    console.log(
        "Starting generation..."
    );


    const employees =
    await createEmployees();



    console.log(
        "Employees ready:",
        employees.length
    );



    await createRequests(
        employees
    );



    console.log(
        "Generation completed"
    );

}



main()

.then(()=>{

    process.exit(0);

})

.catch(error=>{

    console.error(error);

    process.exit(1);

});