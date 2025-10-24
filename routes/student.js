import express from "express";

const router = express.Router();

router.get('/all',(req,res) => {
    res.send("all students ");
})
router.post('/create',(req,res) => {
    res.send("Sign in new students ");
})
router.put('/update',(req,res) => {
    res.send("update the student ID ");
})
router.delete('/delete',(req,res) => {
    res.send("Remove student from the database ");
})

export default router;