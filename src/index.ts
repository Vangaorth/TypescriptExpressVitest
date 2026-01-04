import express, { Express, Request, Response } from "express"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import { variables } from "./theme/variables"

dotenv.config()

const useDebugConsoleLog =
  process.env.USE_DEBUG_CONSOLE_LOG?.toLowerCase() === "true"

const app: Express = express()
app.use(bodyParser.urlencoded({ extended: true }))

const port = process.env.PORT || 3000

app.get("/", (_req: Request, res: Response) => {
  if (useDebugConsoleLog) {
    console.log(`Margin is ${variables.margin}`)
  }
  res.send({})
})

app.listen(port, () => {
  if (useDebugConsoleLog) {
    console.log(`[server]: Server is running at http://localhost:${port}`)
  }
})
