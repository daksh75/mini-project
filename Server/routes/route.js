import express from 'express'
import {  getUser , updateUser , deleteUser ,signup,login} from '../controller/userLogic.js'

const router = express.Router()




  router.get('/getuserr',  getUser)

  router.put('/updateuserr/:userID', updateUser)

  router.delete('/deleteuserr/:userID', deleteUser)

  
  router.post('/signupp',signup)

  router.post('/loginn',login)

export default router

 