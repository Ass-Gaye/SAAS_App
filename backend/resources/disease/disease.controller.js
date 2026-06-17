import axios from "axios";

import FormData from "form-data";

import fs from "fs";

export const detectDisease =
async (req,res)=>{

  try{

    const form =
      new FormData();

    form.append(

      "file",

      fs.createReadStream(

        req.file.path

      )

    );

    const response =
      await axios.post(

        "http://localhost:8000/predict",

        form,

        {

          headers:

            form.getHeaders(),

        }

      );

    return res.json(

      response.data

    );

  }catch(error){

    return res.status(500)

      .json({

        message:

          "Disease detection failed"

      });

  }

};