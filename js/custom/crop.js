import { paramsDict } from "./params.js";

export let crop = {
  rice: {
    id: "rice",
    displayName: "Rice",
    cropGroup: "Kharif",
    params: [
      paramsDict["115"],
      paramsDict["117"],
      paramsDict["118"],
      // paramsDict["119"],
      paramsDict["60003"],
      paramsDict["60004"],
      paramsDict["60005"],
    ],
  },

  soyabean: {
    id: "soyabean",
    displayName: "Soybean",
    cropGroup: "Kharif",
    params: [
      paramsDict["225"],
      paramsDict["227"],
      paramsDict["228"],
      paramsDict["60023"],
      paramsDict["60024"],
      paramsDict["60025"],
    ],
  },
  mustard: {
    id: "mustard",
    displayName: "Mustard",
    cropGroup: "Rabi",
    params: [
      paramsDict["335"],
      paramsDict["337"],
      paramsDict["338"],
      paramsDict["60033"],
      paramsDict["60034"],
      paramsDict["60035"],
    ],
  },
  wheat: {
    id: "wheat",
    displayName: "Wheat",
    cropGroup: "Rabi",
    params: [
      paramsDict["445"],
      paramsDict["447"],
      paramsDict["448"],
      paramsDict["60043"],
      paramsDict["60044"],
      paramsDict["60045"],
    ],
  },

  // wheat: {
  //     id: "wheat",
  //     displayName: "Wheat",
  //     cropGroup: "Rabi",
  //     params: [

  //     ],
  // },
};
