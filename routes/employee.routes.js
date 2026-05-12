const router = require("express").Router();

const employeeController = require("../controllers/employee.controller");

const { verifyToken } = require("../middlewares/auth.middleware");

const { isAdmin } = require("../middlewares/role.middleware");

// Get All Employees
router.get("/", verifyToken, employeeController.getEmployees);

// Get Single Employee
router.get("/:id", verifyToken, employeeController.getEmployee);

// Add Employee
router.post("/", verifyToken, isAdmin, employeeController.createEmployee);

// Update Employee
router.put("/:id", verifyToken, isAdmin, employeeController.updateEmployee);

// Delete Employee
router.delete("/:id", verifyToken, isAdmin, employeeController.deleteEmployee);

module.exports = router;
