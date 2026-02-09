import express from 'express'
import { chatBotController } from '../controllers/chatBotController'

let chatBotRoutes = express.Router()

chatBotRoutes.post('/ask', chatBotController)


export default chatBotRoutes
