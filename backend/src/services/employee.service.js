const prisma = require("../prisma/client");


exports.getEmployees = async () => {

    return await prisma.employee.findMany({
        include: {
            department: true
        }
    });

};


exports.createEmployee = async (data) => {

    return await prisma.employee.create({
        data: {
            fullName: data.fullName,
            position: data.position,
            departmentId: data.departmentId
        },
        include: {
            department: true
        }
    });

};