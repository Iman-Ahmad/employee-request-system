const requestService = require("../services/request.service");



exports.getRequests = async(req,res)=>{


try{


const requests =
await requestService.getRequests(
req.query
);


res.json(requests);



}catch(error){


res.status(500).json({

message:error.message

});


}


};



exports.createRequest = async(req,res)=>{


    try{

        const request =
            await requestService.createRequest(req.body);


        res.status(201).json(request);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

exports.changeStatus = async(req,res)=>{

    try{

        const updatedRequest =
        await requestService.changeStatus(
            req.params.id,
            req.body.status
        );


        res.json(updatedRequest);


    }catch(error){

        res.status(400).json({
            message:error.message
        });

    }

};

exports.changeExecutor = async(req,res)=>{

    try{

        const request =
            await requestService.changeExecutor(
                req.params.id,
                req.body.executorId
            );


        res.json(request);


    }catch(error){

        res.status(400).json({
            message:error.message
        });

    }

};