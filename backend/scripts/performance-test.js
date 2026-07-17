const prisma = require("../src/prisma/client");


async function main(){


    const executorId = 5;


    console.log(
        "Testing executor:",
        executorId
    );


    const start =
        performance.now();



    const requests =
        await prisma.request.findMany({

            where:{

                executorId,

                status:"IN_PROGRESS",

                deadline:{
                    lt:new Date()
                }

            },


            orderBy:{
                deadline:"asc"
            }

        });



    const end =
        performance.now();



    console.log(
        "Found requests:",
        requests.length
    );


    console.log(
        "Execution time:",
        (end-start).toFixed(2),
        "ms"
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