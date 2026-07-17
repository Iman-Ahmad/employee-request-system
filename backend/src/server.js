const express = require("express");

const cors = require("cors");

const employeeRoutes = require("./routes/employee.routes");

const requestRoutes = require("./routes/request.routes");

const reportRoutes = require("./routes/report.routes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/employees", employeeRoutes);

app.use("/api/requests", requestRoutes);

app.use("/api/reports", reportRoutes);

app.get("/", (req, res) => {
    res.send("Employee Request System API");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});