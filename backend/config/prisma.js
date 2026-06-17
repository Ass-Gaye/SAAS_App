import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

prisma.$connect()
.then(() => console.log('prisma connected to database'))
.catch((err) => console.log('prisma connection failed', err));


export default prisma;