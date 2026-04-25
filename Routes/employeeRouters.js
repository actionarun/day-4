import express from 'express'
import { createEmployee, getEmployee, getEmployeeByid, updateEmployeeId } from '../Controllers/employeeController.js';

const router = express.Router();
router.post('/create-employee',createEmployee);
router.get('/get-empdetail',getEmployee);
router.get('/get-empdetailbyid/:id',getEmployeeByid);
router.put('/updateemp/:email',updateEmployeeId);

export default router;