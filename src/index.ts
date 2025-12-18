import express, { Express, Request, Response } from 'express';
import 'dotenv/config'
import bodyParser from "body-parser";
import cors from "cors";
import http from "http";

const app: Express = express();
const port: number = Number(process.env.PORT) || 3001;

app.use(cors({
    credentials: true,
}));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json({ limit: "5mb" }));

app.get('/', (req: Request, res: Response) => {
    res.send("Hello World!")
});

const server = http.createServer(app);
server.listen(port, () => {
    console.log(`Server is running on port:${port}`)
});