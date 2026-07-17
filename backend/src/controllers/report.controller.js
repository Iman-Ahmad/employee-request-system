const reportService =
require("../services/report.service");


exports.getReport = async(req,res)=>{


try{


const report =
await reportService.getReport();


res.json(report);



}catch(error){


res.status(500).json({

message:error.message

});


}


};