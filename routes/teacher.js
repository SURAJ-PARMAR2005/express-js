import express from "express";

const router = express.Router();

router.get('/all',(req,res) => {
    res.send("all teacher ");
})
router.post('/create',(req,res) => {
    res.send("Sign in new teacher ");
})
router.put('/update',(req,res) => {
    res.send("update the  teacher ID ");
})
router.delete('/delete',(req,res) => {
    res.send("Remove teacher from the database ");
})

export default router;