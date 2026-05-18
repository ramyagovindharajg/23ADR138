const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const users = [
    

  { Id: "d146095a-0d86-4a34-9e69-3900a14576bc", Type: "Result",Message:"mid-sem", timestap:"2026-04-22 17:51:30" },
  { Id: "b283218f-ea5a-4b7c-93a9-if2f40d64b0", Type: "Placement",Message:"CSX Corporatio hiring", timestap:"2026-04-22 17:51:18" },
  { Id: "81589ada-0d86-4a34-9e69-3900a14576bc", Type: "Event",Message:"farewell", timestap:"2026-04-22 17:51:36" },
  { Id: "0005513a-0d86-4a34-9e69-3900a14576bc", Type: "Result",Message:"mid-sem", timestap:"2026-04-22 17:51:54" },
  { Id: "ea836726-0d86-4a34-9e69-3900a14576bc", Type: "Result",Message:"project-review", timestap:"2026-04-22 17:51:42" },
  { Id: "003cb427-0d86-4a34-9e69-3900a14576bc", Type: "Result",Message:"external", timestap:"2026-04-22 17:51:30" },
  { Id: "e5c4ff20-0d86-4a34-9e69-3900a14576bc", Type: "Result",Message:"project-review", timestap:"2026-04-22 17:51:18" },
  { Id: "1cfce5ee-0d86-4a34-9e69-3900a14576bc", Type: "Result",Message:"tech-fest", timestap:"2026-04-22 17:51:06" },
  { Id: "cf2885a6-0d86-4a34-9e69-3900a14576bc", Type: "Result",Message:"project-review", timestap:"2026-04-22 17:51:54" },
  { Id: "d146095a-0d86-4a34-9e69-3900a14576bc", Type: "Placement",Message:"Advanced Micro Device Inc. hiring", timestap:"2026-04-22 17:51:42" }
    
] 


app.get("/users", (req, res) => {

  res.json(users)

})

app.listen(5000, () => {

  console.log("Server running on port 5000")

})

const user=[]