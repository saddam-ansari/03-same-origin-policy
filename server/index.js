import express from "express";
import { log } from "node:console";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appA = express();
const appB = express();

const PORT_A = 5000;
const PORT_B = 5001;

appA.disable("x-powered-by");
appB.disable("x-powered-by");

appA.use(express.text());
appB.use(express.text());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const clientPath = path.join(__dirname, "../client/dist");

const framePath = path.join(__dirname, "pages", "frame.html");

appA.get("/frame", (req, res) => {
    res.sendFile(framePath);
});

appB.get("/frame", (req, res) => {
    res.sendFile(framePath);
});

appA.get("/api/user", (req, res) => {
    console.log("Server A received GET request");

    return res.status(200).json({
        server: "Server A",
        origin: "http://localhost:5000",
        user: {
            id: 1,
            name: "Demo user A",
            role: "Developer"
        }
    });
});

appB.get("/api/user", (req, res) => {
    console.log("Server B received GET request");
    return res.status(200).json({
        server: "Server B",
        origin: "http://localhost:5001",
        user: {
            id: 2,
            name: "Demo user B",
            role: "Tester"
        }
    });
});

const message = [];

appB.post("/api/message", (req, res) => {
    console.log("Server B received POST request");
    console.log("Request Origin:", req.get("origin"));
    console.log("Request Body:", req.body);

    if (typeof req.body !== "string" || !req.body.trim()) {
        return res.status(400).json({
            message: "A text message is required"
        })
    }

    message.push(req.body);
    res.status(201).json({
        message: "Message saved successfully"
    })
});

appB.get("/api/message", (req, res) => {
    res.json(message)
})

appA.use(express.static(clientPath));


appB.get("/demo-image", (req, res) => {
    res.type("image/svg+xml");
    res.send(`
    <svg xmlns="http://www.w3.org/2000/svg"
         width="300"
         height="150">

      <rect width="300"
            height="150"
            fill="royalblue" />

      <text x="150"
            y="80"
            fill="white"
            font-size="20"
            text-anchor="middle">
        Server B Image
      </text>

    </svg>
  `);
});

appA.listen(PORT_A, "localhost", () => {
    console.log(
        `Server A: http://localhost:${PORT_A}`
    );
});

appB.listen(PORT_B, "localhost", () => {
    console.log(
        `Server B: http://localhost:${PORT_B}`
    );
})