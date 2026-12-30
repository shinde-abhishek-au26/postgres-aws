import "dotenv/config";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

const certPath = fileURLToPath(
    new URL("../../global-bundle.pem", import.meta.url)
);

if (!fs.existsSync(certPath)) {
    throw new Error(
        `SSL certificate missing at ${certPath}. global-bundle.pem ko project root mein rakhein.`
    );
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("DATABASE_URL .env file mein missing hai.");
}

const adapter = new PrismaPg({
    connectionString,
    ssl: {
        ca: fs.readFileSync(certPath, "utf8"),
        rejectUnauthorized: true,
    },
});

export const prisma = new PrismaClient({ adapter });