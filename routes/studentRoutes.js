import express from 'express'
import {
    createStudent ,
    viewStudent ,
    updateStudent ,
    deleteStudent
} from "../controllers/studentController.js"

const router = express.Router()

//defining the routes

router.post('/' , createStudent)
router.get('/' , viewStudent)
router.put('/:id' , updateStudent)
router.delete('/:id' , deleteStudent)

export default router;
