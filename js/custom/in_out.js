import { paramsDict } from "./params.js";

export let crop = {

    input: {
        id: "input",
        displayName: "Input",
        cropGroup: "input",
        params: [
            paramsDict["115"],
            paramsDict["117"],
            paramsDict["118"],
            // paramsDict["119"],
            paramsDict["225"],
            paramsDict["227"],
            paramsDict["228"],

        ],
    },

    output: {
        id: "output",
        displayName: "Output",
        cropGroup: "output",
        params: [
            paramsDict["60003"],
            paramsDict["60004"],
            paramsDict["60005"],
            paramsDict["60023"],
            paramsDict["60024"],
            paramsDict["60025"]
        ],
    },
};