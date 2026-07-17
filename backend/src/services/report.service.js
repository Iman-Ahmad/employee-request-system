const prisma = require("../prisma/client");


exports.getReport = async()=>{


    const statusCounts =
        await prisma.request.groupBy({

            by:["status"],

            _count:{
                status:true
            }

        });



    const overdueCount =
        await prisma.request.count({

            where:{

                deadline:{
                    lt:new Date()
                },

                status:{
                    not:"COMPLETED"
                }

            }

        });



    const completedByExecutor =
        await prisma.request.groupBy({

            by:[
                "executorId"
            ],

            where:{

                status:"COMPLETED"

            },


            _count:{

                id:true

            }

        });



    const employees =
        await prisma.employee.findMany();



    const completedWithNames =
        completedByExecutor.map(item=>{


            const employee =
            employees.find(
                e=>e.id===item.executorId
            );


            return {

                executor:
                employee?.fullName
                ||
                "Неизвестно",


                count:
                item._count.id

            };


        });



    return {

        statusCounts,

        overdueCount,

        completedByExecutor:
        completedWithNames

    };


};