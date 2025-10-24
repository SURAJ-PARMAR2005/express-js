import express from "express";
import {allStudent,updateStudent,newStudent,deleteStudent} from "..controllers/student.js";


const router  = express.Router();

router.get('/all',allStudent)
router.post('/create',newStudent)
router.put('/update',updateStudent)
router.delete('/delete',deleteStudent)


export default router;
