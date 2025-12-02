import express from "express"
import router from "./productRoute.js"
const PORT =  3311;
const app = express();

app.use("/product", ProductRoute)


app.listen(
    console.log(`server rusn : ${PORT}`)
)