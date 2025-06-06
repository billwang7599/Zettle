// server.ts
import Fastify from "fastify";

const app = Fastify();

app.get("/api/health", async () => {
    return { msg: "Server is healthy" };
});

app.listen({ port: 3000 }, () => {
    console.log("🚀 Server ready at http://localhost:3000");
});
