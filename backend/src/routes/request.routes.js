const express = require("express");

const router = express.Router();


const requestController =
require("../controllers/request.controller");



router.get(
"/",
requestController.getRequests
);



router.post(
"/",
requestController.createRequest
);


router.patch(
"/:id/status",
requestController.changeStatus
);

router.patch(
"/:id/executor",
requestController.changeExecutor
);

module.exports = router;