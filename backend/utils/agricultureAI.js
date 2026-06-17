export function generateAdvice(question){

  const query =
    question.toLowerCase();

  if(
    query.includes("yellow") &&
    query.includes("rice")
  ){

    return {

      diagnosis:
        "Possible nitrogen deficiency.",

      recommendation: [

        "Apply nitrogen-rich fertilizer.",

        "Check irrigation practices.",

        "Monitor plant growth over the next two weeks.",

      ],

    };

  }

  if(
    query.includes("maize") &&
    query.includes("worms")
  ){

    return {

      diagnosis:
        "Possible fall armyworm infestation.",

      recommendation: [

        "Inspect affected plants.",

        "Use approved pesticides.",

        "Consult local agricultural officers.",

      ],

    };

  }

  return {

    diagnosis:
      "Insufficient information.",

    recommendation: [

      "Provide more details about the crop symptoms.",

    ],

  };

}