import express from 'express'
import { Student } from "../model/student.js";


//CRUD OPERATIONS

//1. POST=> to store new data

export const createStudent = async(req,res) =>{
      try {
           const{  name , age , course , email} = req.body

    //storing the data in db

    const newStudent = new Student({
        name,
        age,
        course,
        email
    })

    await newStudent.save()
    console.log(newStudent)
    
    res.status(201).json({
      message: "Student added successfully",
      data: newStudent
    });

    }
    catch(error) {
        res.status(500).send(error.message)
        console.log("Invalid data input")
    }
}


//2. GET => to fetch and view all the records


export const viewStudent = async (req,res)=> {
    try {
    const students = await Student.find(); // fetch all

    res.status(200).json(students);

  } catch (error) {
    res.status(500).send(error.message);
  }
}


// 3.PUT => To update a data using ID

export const updateStudent = async(req,res) => {
    try {
        const {id} = req.params // access through id
        const updatedData = req.body // to get the fields which are to be updated

        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            updatedData,
            {new : true} // return updated document
        )

        if (!updatedStudent) {
            return res.status(404).send("Student record not found")
        }
        res.status(200).json(updatedStudent)
    }

    catch (error){
        res.status(500).send(error.message);
    }

}


//4.DELETE => to delete the student data that matches the id


export const deleteStudent = async(req,res) => {
    try {

        const {id} = req.params // access through id
        const deletedStudent = await Student.findByIdAndDelete(id)
        
        if (!deletedStudent) {
            return res.status(404).send("Student record not deleted")
        }
        res.status(200).json(deletedStudent)
    }

    catch (error){
        res.status(500).send(error.message);
    }
}