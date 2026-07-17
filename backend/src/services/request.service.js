const prisma = require("../prisma/client");


const getRequests = async(filters={})=>{


const where={};



if(filters.status){

    where.status = filters.status;

}



if(filters.executorId){

    where.executorId =
        Number(filters.executorId);

}



if(filters.departmentId){

    where.executor = {

        departmentId:
        Number(filters.departmentId)

    };

}



if(filters.overdue === "true"){


    where.deadline = {

        lt:new Date()

    };


    where.status = {

        not:"COMPLETED"

    };


}



return prisma.request.findMany({

where,


include:{

author:true,

executor:{
include:{
department:true
}
}

},


orderBy:{
deadline:"asc"
}


});


};



exports.createRequest = async (data) => {


    return await prisma.request.create({

        data: {

            number: data.number,

            description: data.description,

            deadline: new Date(data.deadline),

            status: "NEW",

            authorId: data.authorId,

            executorId: data.executorId

        },

        include: {

            author: true,

            executor: true

        }

    });


};

exports.changeStatus = async (id, newStatus) => {

    const request = await prisma.request.findUnique({
        where: {
            id: Number(id)
        }
    });


    if (!request) {
        throw new Error("Request not found");
    }


    const allowedTransitions = {

        NEW: [
            "IN_PROGRESS"
        ],

        IN_PROGRESS: [
            "COMPLETED"
        ],

        COMPLETED: []

    };


    const allowed =
        allowedTransitions[request.status]
        .includes(newStatus);



    if (!allowed) {

        throw new Error(
            `Cannot change status from ${request.status} to ${newStatus}`
        );

    }



    return await prisma.request.update({

        where:{
            id:Number(id)
        },

        data:{
            status:newStatus
        }

    });

};

exports.changeExecutor = async (id, executorId) => {

    const request = await prisma.request.findUnique({
        where: {
            id: Number(id)
        }
    });


    if (!request) {
        throw new Error("Request not found");
    }


    const employee = await prisma.employee.findUnique({
        where: {
            id: Number(executorId)
        }
    });


    if (!employee) {
        throw new Error("Employee not found");
    }


    return await prisma.request.update({

        where: {
            id: Number(id)
        },

        data: {
            executorId: Number(executorId)
        },

        include: {
            executor: true,
            author: true
        }

    });

};

exports.getRequests = getRequests;