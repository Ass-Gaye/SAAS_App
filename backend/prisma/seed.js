import prisma
from "../config/prisma.js";

await prisma.crop.createMany({

  data: [

    {

      name: "Rice",

      season: "Rainy",

    },

    {

      name: "Maize",

      season: "Rainy",

    },

    {

      name: "Groundnut",

      season: "Rainy",

    },

  ],

});

// npx prisma db seed