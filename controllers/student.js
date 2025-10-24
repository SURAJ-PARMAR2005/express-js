import express from "express";

const allStudent = (req,res) => {
    res.send("all Student");
}

const newStudent = (req,res) => {
    res.send("add Student");
}

const updateStudent = (req,res) => {
    res.send("update Student");
}

const deleteStudent = (req,res) => {
    res.send("delete Student");
}

export {allStudent,updateStudent,newStudent,deleteStudent};
