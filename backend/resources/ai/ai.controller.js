import {

  generateAdvice,

} from
"../../utils/agricultureAI.js";

export const ask =
async (req,res)=>{

  const {

    question,

  } = req.body;

  const response =
    generateAdvice(
      question
    );

  return res.json(
    response
  );

};