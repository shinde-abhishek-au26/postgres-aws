
import express, { Request, Response } from "express"
import "dotenv/config";
import { prisma } from "./src/db/database";

const app = express()
app.use(express.json());
const port = process.env.PORT || 3000

app.get("/health", async (req: Request, res: Response) => {
    try {
        const result = await prisma.$queryRaw`SELECT 1`;
        console.log("Resyut", result)
        res.json({ status: "ok", database: "connected" });
    } catch (error) {
        console.error("Health check failed:", error);
        res.status(500).json({ status: "error", database: "disconnected" })
    }
})


app.get('/', async (req: Request, res: Response) => {
    try {
        const result = await prisma.todo.findMany()
        res.status(201).json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to get all todo" });
    }
})

app.post("/create-todo", async (req: Request, res: Response) => {
    const title =
        typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) return res.status(400).json({ error: "title is required" });

    try {
        const todo = await prisma.todo.create({ data: { title } });
        res.status(201).json(todo);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to create todo" });
    }
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
