import { get_available_dates } from "./gs-client-0.3.js";

//Function to range of color.Used where category values are integer/float
export function get_color_ramp(param, state, type) {
  // valid range lower bound with minimum color of categories 0
  var min_val = Number.MIN_VALUE;
  // var min_val = 0.001
  var color_arr = [];

  //push minimum value in color arr

  if (!type) {
    var prev_val = param.valid_range[0];
    console.log(
      "satet and param from colorrrr",
      "param",
      param.paramId,
      "state",
      state
    );
    var state_id = state.val;
    console.log("stateeee from color", state_id);

    var transformed_categories = transformCategories(
      param.paramId,
      param.categories,
      // 'agglevel': selectedAggLevel,
      state_id
    );
    console.log("transssssssss::::", transformed_categories);

    if (transformed_categories) {
      param.categories = transformed_categories;
    }

    param.categories.forEach((x, index) => {
      if (param.mapValueConvertor) {
        color_arr.push(
          { val: param.mapValueConvertor(prev_val) - min_val, color: x.color },
          { val: param.mapValueConvertor(x.val), color: x.color }
        );
      } else {
        color_arr.push(
          { val: prev_val - min_val, color: x.color },
          { val: x.val, color: x.color }
        );
      }

      prev_val = x.val;
    });
  } else if (type == "mid") {
    var prevval = "";

    param.categories.forEach((x, index) => {
      if (index != 0) {
        prevval = param.categories[index - 1].val;
        color_arr.push({ val: (x.val + prevval) / 2, color: x.color });
      }
    });
  }

  console.log("Color ramp is:_", color_arr);
  return color_arr;
}

//Function to return color for categorical string.
export function get_color_map(param) {
  var color_map = {};

  param.categories.forEach((x) => {
    color_map[x.val] = x.color;
  });

  return color_map;
}

export let paramsDict = {
  115: {
    paramId: "115",
    displayName: "PAR (Rice)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,

    chart: {
      series_name: "PAR (Rice)",
      title: "PAR (Rice)",
      unit: "",
    },
    total_range: [100],
    valid_range: [0, 100],
    categories: [
      {
        val: 50,
        range_text: "Less than 50",
        name: "Less than 50",
        color: "#800000",
      },
      {
        val: 60,
        range_text: "50 to 60",
        name: "50 to 60",
        color: "#ff0000",
      },
      {
        val: 70,
        range_text: "60 to 70",
        name: "60 to 70",
        color: "#e16b40",
      },
      {
        val: 80,
        range_text: "70 to 80",
        name: "70 to 80",
        color: "#87be55",
      },
      {
        val: 80,
        range_text: "More than 80",
        name: "More than 80",
        color: "#1c6026",
      },
    ],
  },
  117: {
    paramId: "117",
    displayName: "FPAR (Rice)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "FPAR (Rice)",
      title: "FPAR (Rice)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 0.8,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },

  118: {
    paramId: "118",
    displayName: "Water Scaler (Rice)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "Water Scale (Rice)",
      title: "Water Scale (Rice)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 1.0,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },

  119:{
    paramId:"119",
    displayName:"Planting Date",
    avlDateOptions:[],
    selectedDate:'',
    isDerivedParam:false,
    chart: {
      series_name: "Planting Date",
      title: "Planting Date",
      unit:''
    },
    valid_range:[0,1],
    categories: [
      {
        val: 10000,
        range_text: "Less than 0.50",
        name: "Extreme",
        color: "#800000",
      },
      {
        val: 40000,
        range_text: "0.50 to 0.60",
        name: "Severe",
        color: "#ff0000",
      },
      {
        val: 70000,
        range_text: "0.60 to 0.70",
        name: "Moderate",
        color: "#e16b40",
      },
      {
        val:80000,
        range_text: "0.70 to 0.80",
        name: "Mild",
        color: "#87be55",
      },
      {
        val: 100000,
        range_text: "More than 1.00",
        name: "Normal",
        color: "#1c6026",
      },
    ],
  },

  60003: {
    paramId: "60003",
    displayName: "periodical APAR (Rice)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
      },
      {
        lbl: "2023",
        val: "2023-06-26",
      },
      {
        lbl: "2022",
        val: "2022-06-26",
      },
      {
        lbl: "2021",
        val: "2021-06-26",
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "periodical APAR (Rice)",
      title: "periodical APAR (Rice)",
      unit: "",
    },
    valid_range: [0, 700],
    categories: [
      {
        val: 200,
        range_text: "Less than 200",
        name: "Less than 200",
        color: "#800000",
      },
      {
        val: 300,
        range_text: "200 to 300",
        name: "200 to 300",
        color: "#ff0000",
      },
      {
        val: 375,
        range_text: "300 to 375",
        name: "300 to 375",
        color: "#e16b40",
      },
      {
        val: 440,
        range_text: "375 to 500",
        name: "375 to 500",
        color: "#87be55",
      },
      {
        val: 999,
        range_text: "More than 500",
        name: "More than 500",
        color: "#1c6026",
      },
    ],
  },

  60004: {
    paramId: "60004",
    displayName: "Biomass (Rice)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
      },
      {
        lbl: "2023",
        val: "2023-06-26",
      },
      {
        lbl: "2022",
        val: "2022-06-26",
      },
      {
        lbl: "2021",
        val: "2021-06-26",
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "Biomass (Rice)",
      title: "Biomass (Rice)",
      unit: "",
    },
    valid_range: [0, 11000],
    categories: [
      {
        val: 2400,
        range_text: "Less than 2400",
        name: "Less than 2400",
        color: "#800000",
      },
      {
        val: 4800,
        range_text: "2400 to 4800",
        name: "2400 to 4800",
        color: "#ff0000",
      },
      {
        val: 7200,
        range_text: "4800 to 7200",
        name: "4800 to 7200",
        color: "#e16b40",
      },
      {
        val: 9600,
        range_text: "7200 to 9600",
        name: "7200 to 9600",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 9600",
        name: "More than 9600",
        color: "#1c6026",
      },
    ],
  },

  60005: {
    paramId: "60005",
    displayName: "Yield (Rice)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
      },
      {
        lbl: "2023",
        val: "2023-06-26",
      },
      {
        lbl: "2022",
        val: "2022-06-26",
      },
      {
        lbl: "2021",
        val: "2021-06-26",
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "Yield (Rice) (Kg/ha)",
      title: "Yield (Rice) (Kg/ha)",
      unit: "",
    },
    valid_range: [0, 11000],
    categories: [
      {
        val: 2300,
        range_text: "Less than 2400",
        name: "Less than 2400",
        color: "#800000",
      },
      {
        val: 2900,
        range_text: "2400 to 2900",
        name: "2300 to 2911",
        color: "#ff0000",
      },
      {
        val: 3400,
        range_text: "2900 to 3400",
        name: "2900 to 3400",
        color: "#e16b40",
      },
      {
        val: 4000,
        range_text: "3400 to 4000",
        name: "3400 to 4000",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 4000",
        name: "More than 4000",
        color: "#1c6026",
      },
    ],
  },

  225: {
    paramId: "225",
    displayName: "PAR (Soybean)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,

    chart: {
      series_name: "PAR (Soybean)",
      title: "PAR (Soybean)",
      unit: "",
    },
    total_range: [100],
    valid_range: [0, 100],
    categories: [
      {
        val: 50,
        range_text: "Less than 50",
        name: "Less than 50",
        color: "#800000",
      },
      {
        val: 60,
        range_text: "50 to 60",
        name: "50 to 60",
        color: "#ff0000",
      },
      {
        val: 70,
        range_text: "60 to 70",
        name: "60 to 70",
        color: "#e16b40",
      },
      {
        val: 80,
        range_text: "70 to 80",
        name: "70 to 80",
        color: "#87be55",
      },
      {
        val: 80,
        range_text: "More than 80",
        name: "More than 80",
        color: "#1c6026",
      },
    ],
  },
  227: {
    paramId: "227",
    displayName: "FPAR (Soybean)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "FPAR (Soybean)",
      title: "FPAR (Soybean)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 0.8,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },

  228: {
    paramId: "228",
    displayName: "Water Scaler (Soybean)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "Water Scale (Soybean)",
      title: "Water Scale (Soybean)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 0.8,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },

  60023: {
    paramId: "60023",
    displayName: "periodical APAR (Soybean)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
      },

      // {
      //   lbl: "2019",
      //   val: "2019-06-26"
      // },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "periodical APAR (Soybean)",
      title: "periodical APAR (Soybean)",
      unit: "",
    },
    valid_range: [0, 700],
    categories: [
      {
        val: 200,
        range_text: "Less than 200",
        name: "Less than 200",
        color: "#800000",
      },
      {
        val: 300,
        range_text: "200 to 300",
        name: "200 to 300",
        color: "#ff0000",
      },
      {
        val: 375,
        range_text: "300 to 375",
        name: "300 to 375",
        color: "#e16b40",
      },
      {
        val: 440,
        range_text: "375 to 440",
        name: "375 to 440",
        color: "#87be55",
      },
      {
        val: 999,
        range_text: "More than 500",
        name: "More than 500",
        color: "#1c6026",
      },
    ],
  },

  60024: {
    paramId: "60024",
    displayName: "Biomass (Soybean)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
      },

      // {
      //   lbl: "2019",
      //   val: "2019-06-26"
      // },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "Biomass Soybean",
      title: "Biomass (Soybean)",
      unit: "",
    },
    valid_range: [0, 11000],
    categories: [
      {
        val: 2400,
        range_text: "Less than 2400",
        name: "Less than 2400",
        color: "#800000",
      },
      {
        val: 4800,
        range_text: "2400 to 4800",
        name: "2400 to 4800",
        color: "#ff0000",
      },
      {
        val: 7200,
        range_text: "4800 to 7200",
        name: "4800 to 7200",
        color: "#e16b40",
      },
      {
        val: 9600,
        range_text: "7200 to 9600",
        name: "7200 to 9600",
        color: "#87be55",
      },
      {
        val: 99999,
        range_text: "More than 9600",
        name: "More than 9600",
        color: "#1c6026",
      },
    ],
  },

  60025: {
    paramId: "60025",
    displayName: "Yield (Soybean)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-05-08",
      },

      // {
      //   lbl: "2019",
      //   val: "2019-06-26"
      // },
    ],
    selectedDate: { lbl: "2024", val: "2024-05-08" },
    isDerivedParam: true,
    chart: {
      series_name: "Yield (Soybean) (Kg/ha)",
      title: "Yield (Soybean) (Kg/ha)",
      unit: "",
    },
    valid_range: [0, 2400],
    categories: [
      {
        val: 400,
        range_text: "Less than 400",
        name: "Less than 400",
        color: "#800000",
      },
      {
        val: 550,
        range_text: "400 to 550",
        name: "400 to 550",
        color: "#ff0000",
      },
      {
        val: 600,
        range_text: "550 to 600",
        name: "550 to 600",
        color: "#e16b40",
      },
      {
        val: 750,
        range_text: "600 to 750",
        name: "600 to 750",
        color: "#87be55",
      },
      {
        val: 99999,
        range_text: "More than 750",
        name: "More than 750",
        color: "#1c6026",
      },
    ],
  },

  335: {
    paramId: "335",
    displayName: "PAR (Mustard)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,

    chart: {
      series_name: "PAR (Mustard)",
      title: "PAR (Mustard)",
      unit: "",
    },
    total_range: [100],
    valid_range: [0, 100],
    categories: [
      {
        val: 50,
        range_text: "Less than 50",
        name: "Less than 50",
        color: "#800000",
      },
      {
        val: 60,
        range_text: "50 to 60",
        name: "50 to 60",
        color: "#ff0000",
      },
      {
        val: 70,
        range_text: "60 to 70",
        name: "60 to 70",
        color: "#e16b40",
      },
      {
        val: 80,
        range_text: "70 to 80",
        name: "70 to 80",
        color: "#87be55",
      },
      {
        val: 80,
        range_text: "More than 80",
        name: "More than 80",
        color: "#1c6026",
      },
    ],
  },
  337: {
    paramId: "337",
    displayName: "FPAR (Mustard)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "FPAR (Mustard)",
      title: "FPAR (Mustard)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 0.8,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },

  338: {
    paramId: "338",
    displayName: "Water Scaler (Mustard)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "Water Scale (Mustard)",
      title: "Water Scale (Mustard)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 1.0,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },
  60033: {
    paramId: "60033",
    displayName: "periodical APAR (Mustard)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
        // },
        // {
        //   lbl: "2023",
        //   val: "2024-04-17"
        // },
        // {
        //   lbl: "2022",
        //   val: "2023-04-17"
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "periodical APAR (Rice)",
      title: "periodical APAR (Rice)",
      unit: "",
    },
    valid_range: [0, 9999],
    categories: [
      {
        val: 200,
        range_text: "Less than 200",
        name: "Less than 200",
        color: "#800000",
      },
      {
        val: 300,
        range_text: "200 to 300",
        name: "200 to 300",
        color: "#ff0000",
      },
      {
        val: 375,
        range_text: "300 to 375",
        name: "300 to 375",
        color: "#e16b40",
      },
      {
        val: 440,
        range_text: "375 to 500",
        name: "375 to 500",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 500",
        name: "More than 500",
        color: "#1c6026",
      },
    ],
  },
  60034: {
    paramId: "60034",
    displayName: "Biomass (Mustard)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
        // },
        // {
        //   lbl: "2023",
        //   val: "2024-04-17"
        // },
        // {
        //   lbl: "2022",
        //   val: "2023-04-17"
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "Biomass (Mustard)",
      title: "Biomass (Mustard)",
      unit: "",
    },
    valid_range: [0, 9999],
    categories: [
      {
        val: 200,
        range_text: "Less than 200",
        name: "Less than 200",
        color: "#800000",
      },
      {
        val: 300,
        range_text: "200 to 300",
        name: "200 to 300",
        color: "#ff0000",
      },
      {
        val: 375,
        range_text: "300 to 375",
        name: "300 to 375",
        color: "#e16b40",
      },
      {
        val: 440,
        range_text: "375 to 500",
        name: "375 to 500",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 500",
        name: "More than 500",
        color: "#1c6026",
      },
    ],
  },
  60035: {
    paramId: "60035",
    displayName: "Yield (Mustard)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
        // },
        // {
        //   lbl: "2023",
        //   val: "2024-04-17"
        // },
        // {
        //   lbl: "2022",
        //   val: "2023-04-17"
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "Yield (Mustard)",
      title: "Yield (Mustard)",
      unit: "",
    },
    valid_range: [0, 9999],
    categories: [
      {
        val: 1000,
        range_text: "Less than 1000",
        name: "Less than 1000",
        color: "#800000",
      },
      {
        val: 1200,
        range_text: "1000 to 1200",
        name: "1000 to 1200",
        color: "#ff0000",
      },
      {
        val: 1400,
        range_text: "1200 to 1400",
        name: "1200 to 1400",
        color: "#e16b40",
      },
      {
        val: 1600,
        range_text: "1400 to 1600",
        name: "1400 to 1600",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 9999",
        name: "More than 9999",
        color: "#1c6026",
      },
    ],
  },

  445: {
    paramId: "445",
    displayName: "PAR (Wheat)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,

    chart: {
      series_name: "PAR (Wheat)",
      title: "PAR (Wheat)",
      unit: "",
    },
    total_range: [100],
    valid_range: [0, 100],
    categories: [
      {
        val: 50,
        range_text: "Less than 50",
        name: "Less than 50",
        color: "#800000",
      },
      {
        val: 60,
        range_text: "50 to 60",
        name: "50 to 60",
        color: "#ff0000",
      },
      {
        val: 70,
        range_text: "60 to 70",
        name: "60 to 70",
        color: "#e16b40",
      },
      {
        val: 80,
        range_text: "70 to 80",
        name: "70 to 80",
        color: "#87be55",
      },
      {
        val: 80,
        range_text: "More than 80",
        name: "More than 80",
        color: "#1c6026",
      },
    ],
  },
  447: {
    paramId: "447",
    displayName: "FPAR (Wheat)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "FPAR (Wheat)",
      title: "FPAR (Wheat)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 0.8,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },

  448: {
    paramId: "448",
    displayName: "Water Scaler (Wheat)",
    avlDateOptions: [],
    selectedDate: "",
    isDerivedParam: false,
    chart: {
      series_name: "Water Scale (Wheat)",
      title: "Water Scale (Wheat)",
      unit: "",
    },
    valid_range: [0, 1],
    categories: [
      {
        val: 0.5,
        range_text: "Less than 0.50",
        name: "Less than 0.50",
        color: "#800000",
      },
      {
        val: 0.6,
        range_text: "0.50 to 0.60",
        name: "0.50 to 0.60",
        color: "#ff0000",
      },
      {
        val: 0.7,
        range_text: "0.60 to 0.70",
        name: "0.60 to 0.70",
        color: "#e16b40",
      },
      {
        val: 0.8,
        range_text: "0.70 to 0.80",
        name: "0.70 to 0.80",
        color: "#87be55",
      },
      {
        val: 1.0,
        range_text: "More than 0.80",
        name: "More than 0.80",
        color: "#1c6026",
      },
    ],
  },

  60043: {
    paramId: "60043",
    displayName: "periodical APAR (Wheat)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
        // },
        // {
        //   lbl: "2023",
        //   val: "2024-04-17"
        // },
        // {
        //   lbl: "2022",
        //   val: "2023-04-17"
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "periodical APAR (Wheat)",
      title: "periodical APAR (Wheat)",
      unit: "",
    },
    valid_range: [0, 9999],
    categories: [
      {
        val: 200,
        range_text: "Less than 200",
        name: "Less than 200",
        color: "#800000",
      },
      {
        val: 300,
        range_text: "200 to 300",
        name: "200 to 300",
        color: "#ff0000",
      },
      {
        val: 375,
        range_text: "300 to 375",
        name: "300 to 375",
        color: "#e16b40",
      },
      {
        val: 440,
        range_text: "375 to 500",
        name: "375 to 500",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 500",
        name: "More than 500",
        color: "#1c6026",
      },
    ],
  },
  60044: {
    paramId: "60044",
    displayName: "Biomass (Wheat)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
        // },
        // {
        //   lbl: "2023",
        //   val: "2024-04-17"
        // },
        // {
        //   lbl: "2022",
        //   val: "2023-04-17"
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "Biomass (Wheat)",
      title: "Biomass (Wheat)",
      unit: "",
    },
    valid_range: [0, 9999],
    categories: [
      {
        val: 200,
        range_text: "Less than 200",
        name: "Less than 200",
        color: "#800000",
      },
      {
        val: 300,
        range_text: "200 to 300",
        name: "200 to 300",
        color: "#ff0000",
      },
      {
        val: 375,
        range_text: "300 to 375",
        name: "300 to 375",
        color: "#e16b40",
      },
      {
        val: 440,
        range_text: "375 to 500",
        name: "375 to 500",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 500",
        name: "More than 500",
        color: "#1c6026",
      },
    ],
  },
  60045: {
    paramId: "60045",
    displayName: "Yield (Wheat)",
    avlDateOptions: [
      {
        lbl: "2024",
        val: "2024-06-26",
        // },
        // {
        //   lbl: "2023",
        //   val: "2024-04-17"
        // },
        // {
        //   lbl: "2022",
        //   val: "2023-04-17"
      },
    ],
    selectedDate: { lbl: "2024", val: "2024-06-26" },
    isDerivedParam: true,
    chart: {
      series_name: "Yield (Wheat)",
      title: "Yield (Wheat)",
      unit: "",
    },
    valid_range: [0, 9999],
    categories: [
      {
        val: 1000,
        range_text: "Less than 1000",
        name: "Less than 1000",
        color: "#800000",
      },
      {
        val: 2000,
        range_text: "1000 to 2000",
        name: "1000 to 2000",
        color: "#ff0000",
      },
      {
        val: 3000,
        range_text: "2000 to 3000",
        name: "2000 to 3000",
        color: "#e16b40",
      },
      {
        val: 4000,
        range_text: "3000 to 4000",
        name: "3000 to 4000",
        color: "#87be55",
      },
      {
        val: 9999,
        range_text: "More than 9999",
        name: "More than 9999",
        color: "#1c6026",
      },
    ],
  },
};

export function transformCategories(param, categories, state) {
  // obj.state=state
  var parent_code = state;
  var param = param;
  var base_categories = categories;
  console.log("pareeeeeentr code state", parent_code);

  console.log("Param js codlourrrrrr", param, parent_code);

  if (param === "60005") {
    // console.log("ifff loooppp cateeeeeee");

    if (parent_code === "C91S28") {
      return [
        {
          val: 3000,
          range_text: "Less than 3000",
          name: "Less than 3000",
          color: "#FF0000",
        },
        {
          val: 3300,
          range_text: "3000 to 3300",
          name: "3000 to 3300",
          color: "#FFA62D",
        },
        {
          val: 3400,
          range_text: "3300 to 3400",
          name: "3300 to 3400",
          color: "#FFFF00",
        },
        {
          val: 3500,
          range_text: "3400 to 3500",
          name: "3400 to 3500",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 3500",
          name: "More than 3500",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S18") {
      return [
        {
          val: 2500,
          range_text: "Less than 2500",
          name: "Less than 2500",
          color: "#FF0000",
        },
        {
          val: 2700,
          range_text: "2500 to 2700",
          name: "2500 to 2700",
          color: "#FFA62D",
        },
        {
          val: 2900,
          range_text: "2700 to 2900",
          name: "2700 to 2900",
          color: "#FFFF00",
        },
        {
          val: 3100,
          range_text: "2900 to 3100",
          name: "2900 to 3100",
          color: "#33FF00",
        },
        {
          val: 3300,
          range_text: "3100 to 3300",
          name: "3100-3500",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S10") {
      return [
        {
          val: 2000,
          range_text: "Less than 2000",
          name: "Less than 2000",
          color: "#FF0000",
        },
        {
          val: 2500,
          range_text: "2000 to 2500",
          name: "2000 to 2500",
          color: "#FFA62D",
        },
        {
          val: 2750,
          range_text: "2500 to 2750",
          name: "2500 to 2750",
          color: "#FFFF00",
        },
        {
          val: 3000,
          range_text: "2750 to 3000",
          name: "2750 to 3000",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3000",
          name: "More than 3000",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S22") {
      return [
        {
          val: 2500,
          range_text: "Less than 2500",
          name: "Less than 2500",
          color: "#FF0000",
        },
        {
          val: 3000,
          range_text: "2500 to 3000",
          name: "2500 to 3000",
          color: "#FFA62D",
        },
        {
          val: 3400,
          range_text: "3000 to 3400",
          name: "3000 to 3400",
          color: "#FFFF00",
        },
        {
          val: 3600,
          range_text: "3400 to 3600",
          name: "3400 to 3600",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3600",
          name: "More than 3600",
          color: "#044C05",
        },
      ];
    } else if (parent_code == "C91S6") {
      return [
        {
          val: 2500,
          range_text: "Less than 2500",
          name: "Less than 2500",
          color: "#FF0000",
        },
        {
          val: 3000,
          range_text: "2500 to 3000",
          name: "2500 to 3000",
          color: "#FFA62D",
        },
        {
          val: 3400,
          range_text: "3000 to 3400",
          name: "3000 to 3400",
          color: "#FFFF00",
        },
        {
          val: 3600,
          range_text: "3400 to 3600",
          name: "3400 to 3600",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3600",
          name: "More than 3600",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S20") {
      return [
        {
          val: 2500,
          range_text: "Less than 2500",
          name: "Less than 2500",
          color: "#FF0000",
        },
        {
          val: 2700,
          range_text: "2500 to 2700",
          name: "2500 to 2700",
          color: "#FFA62D",
        },
        {
          val: 2900,
          range_text: "2700 to 2900",
          name: "2700 to 2900",
          color: "#FFFF00",
        },
        {
          val: 3100,
          range_text: "2900 to 3100",
          name: "2900 to 3100",
          color: "#33FF00",
        },
        {
          val: 3300,
          range_text: "3100 to 3300",
          name: "3100-3500",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S29") {
      return [
        {
          val: 2350,
          range_text: "Less than 2350",
          name: "Less than 2350",
          color: "#FF0000",
        },
        {
          val: 2500,
          range_text: "2350 to 2500",
          name: "2350 to 2500",
          color: "#FFA62D",
        },
        {
          val: 3000,
          range_text: "2500 to 3000",
          name: "2500 to 3000",
          color: "#FFFF00",
        },
        {
          val: 3250,
          range_text: "3000 to 3250",
          name: "3000 to 3250",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3250",
          name: "More than 3250",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S23") {
      return [
        {
          val: 2250,
          range_text: "Less than 2250",
          name: "Less than 2250",
          color: "#FF0000",
        },
        {
          val: 2500,
          range_text: "2250 to 2500",
          name: "2250 to 2500",
          color: "#FFA62D",
        },
        {
          val: 2750,
          range_text: "2500 to 2750",
          name: "2500 to 2750",
          color: "#FFFF00",
        },
        {
          val: 3000,
          range_text: "2750 to 3000",
          name: "2750 to 3000",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3000",
          name: "More than 3000",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S21") {
      return [
        {
          val: 2500,
          range_text: "Less than 2500",
          name: "Less than 2500",
          color: "#FF0000",
        },
        {
          val: 2750,
          range_text: "2500 to 2750",
          name: "2500 to 2750",
          color: "#FFA62D",
        },
        {
          val: 3000,
          range_text: "2750 to 3000",
          name: "2750 to 3000",
          color: "#FFFF00",
        },
        {
          val: 3250,
          range_text: "3000 to 3250",
          name: "3000 to 3250",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3250",
          name: "More than 3250",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S3") {
      return [
        {
          val: 3500,
          range_text: "Less than 3500",
          name: "Less than 3500",
          color: "#FF0000",
        },
        {
          val: 4000,
          range_text: "3500 to 4000",
          name: "3500 to 4000",
          color: "#FFA62D",
        },
        {
          val: 4250,
          range_text: "4000 to 4250",
          name: "4000 to 4250",
          color: "#FFFF00",
        },
        {
          val: 4500,
          range_text: "4250 to 4500",
          name: "4250 to 4500",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 4500",
          name: "More than 4500",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S36") {
      return [
        {
          val: 3000,
          range_text: "Less than 3000",
          name: "Less than 3000",
          color: "#FF0000",
        },
        {
          val: 3250,
          range_text: "3000 to 3250",
          name: "3000 to 3250",
          color: "#FFA62D",
        },
        {
          val: 3500,
          range_text: "3250 to 3500",
          name: "3250 to 3500",
          color: "#FFFF00",
        },
        {
          val: 3750,
          range_text: "3500 to 3750",
          name: "3500 to 3750",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3750",
          name: "More than 3750",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S9") {
      return [
        {
          val: 2500,
          range_text: "Less than 2500",
          name: "Less than 2500",
          color: "#FF0000",
        },
        {
          val: 2750,
          range_text: "2500 to 2750",
          name: "2500 to 2750",
          color: "#FFA62D",
        },
        {
          val: 3000,
          range_text: "2750 to 3000",
          name: "2750 to 3000",
          color: "#FFFF00",
        },
        {
          val: 3250,
          range_text: "3000 to 3250",
          name: "3000 to 3250",
          color: "#33FF00",
        },
        {
          val: 9999,
          range_text: "More than 3250",
          name: "More than 3250",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S19") {
      return [
        {
          val: 2500,
          range_text: "Less than 2500",
          name: "Less than 2500",
          color: "#FF0000",
        },
        {
          val: 2700,
          range_text: "2500 to 2700",
          name: "2500 to 2700",
          color: "#FFA62D",
        },
        {
          val: 2900,
          range_text: "2700 to 2900",
          name: "2700 to 2900",
          color: "#FFFF00",
        },
        {
          val: 3100,
          range_text: "2900 to 3100",
          name: "2900 to 3100",
          color: "#33FF00",
        },
        {
          val: 3300,
          range_text: "3100 to 3300",
          name: "3100-3300",
          color: "#044C05",
        },
      ];
    }
  }

  /////////////   For Biomass ////////////////
  else if (param === "60004") {
    if (parent_code === "C91S28") {
      return [
        {
          val: 7200,
          range_text: "Less than 7200",
          name: "Less than 7200",
          color: "#FF0000",
        },
        {
          val: 7920,
          range_text: "7200 to 7920",
          name: "7200 to 7920",
          color: "#FFA62D",
        },
        {
          val: 8160,
          range_text: "7920 to 8160",
          name: "7920 to 8160",
          color: "#FFFF00",
        },
        {
          val: 8400,
          range_text: "8160 to 8400",
          name: "8160 to 8400",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 8400",
          name: "More than 8400",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S18") {
      return [
        {
          val: 5000,
          range_text: "Less than 5000",
          name: "Less than 5000",
          color: "#FF0000",
        },
        {
          val: 5400,
          range_text: "5000 to 5400",
          name: "5000 to 5400",
          color: "#FFA62D",
        },
        {
          val: 5800,
          range_text: "5400 to 5800",
          name: "5400 to 5800",
          color: "#FFFF00",
        },
        {
          val: 6200,
          range_text: "5800 to 6200",
          name: "5800 to 6200",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 6200",
          name: "More than 6200",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S10") {
      return [
        {
          val: 4400,
          range_text: "Less than 4400",
          name: "Less than 4400",
          color: "#FF0000",
        },
        {
          val: 5500,
          range_text: "4400 to 5500",
          name: "4400 to 5500",
          color: "#FFA62D",
        },
        {
          val: 6050,
          range_text: "5500 to 6050",
          name: "5500 to 6050",
          color: "#FFFF00",
        },
        {
          val: 6600,
          range_text: "6050 to 6600",
          name: "6050 to 6600",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 6600",
          name: "More than 6600",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S22") {
      return [
        {
          val: 5000,
          range_text: "Less than 5000",
          name: "Less than 5000",
          color: "#FF0000",
        },
        {
          val: 6000,
          range_text: "5000 to 6000",
          name: "5000 to 6000",
          color: "#FFA62D",
        },
        {
          val: 6800,
          range_text: "6000 to 6800",
          name: "6000 to 6800",
          color: "#FFFF00",
        },
        {
          val: 7200,
          range_text: "6800 to 7200",
          name: "6800 to 7200",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 7200",
          name: "More than 7200",
          color: "#044C05",
        },
      ];
    } else if (parent_code == "C91S6") {
      return [
        {
          val: 5000,
          range_text: "Less than 5000",
          name: "Less than 5000",
          color: "#FF0000",
        },
        {
          val: 6000,
          range_text: "5000 to 6000",
          name: "5000 to 6000",
          color: "#FFA62D",
        },
        {
          val: 6800,
          range_text: "6000 to 6800",
          name: "6000 to 6800",
          color: "#FFFF00",
        },
        {
          val: 7200,
          range_text: "6800 to 7200",
          name: "6800 to 7200",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 7200",
          name: "More than 7200",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S20") {
      return [
        {
          val: 5750,
          range_text: "Less than 5750",
          name: "Less than 5750",
          color: "#FF0000",
        },
        {
          val: 6210,
          range_text: "5750 to 6210",
          name: "5750 to 6210",
          color: "#FFA62D",
        },
        {
          val: 6670,
          range_text: "6210 to 6670",
          name: "6210 to 6670",
          color: "#FFFF00",
        },
        {
          val: 7130,
          range_text: "6670 to 7130",
          name: "6670 to 7130",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 7130 ",
          name: "More than 7130",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S29") {
      return [
        {
          val: 5170,
          range_text: "Less than 5170",
          name: "Less than 5170",
          color: "#FF0000",
        },
        {
          val: 5500,
          range_text: "5170 to 5500",
          name: "5170 to 5500",
          color: "#FFA62D",
        },
        {
          val: 6600,
          range_text: "5500 to 6600",
          name: "5500 to 6600",
          color: "#FFFF00",
        },
        {
          val: 7150,
          range_text: "6600 to 7150",
          name: "6600 to 7150",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 7150",
          name: "More than 7150",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S23") {
      return [
        {
          val: 5175,
          range_text: "Less than 5175",
          name: "Less than 5175",
          color: "#FF0000",
        },
        {
          val: 5750,
          range_text: "5175 to 5750",
          name: "5175 to 5750",
          color: "#FFA62D",
        },
        {
          val: 6325,
          range_text: "5750 to 6325",
          name: "5750 to 6325",
          color: "#FFFF00",
        },
        {
          val: 6900,
          range_text: "6325 to 6900",
          name: "6325 to 6900",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 6900",
          name: "More than 6900",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S21") {
      return [
        {
          val: 5500,
          range_text: "Less than 5500",
          name: "Less than 5500",
          color: "#FF0000",
        },
        {
          val: 6050,
          range_text: "5500 to 6050",
          name: "5500 to 6050",
          color: "#FFA62D",
        },
        {
          val: 6600,
          range_text: "6050 to 6600",
          name: "6050 to 6600",
          color: "#FFFF00",
        },
        {
          val: 7150,
          range_text: "6600 to 7150",
          name: "6600 to 7150",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 7150",
          name: "More than 7150",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S3") {
      return [
        {
          val: 9450,
          range_text: "Less than 9450",
          name: "Less than 9450",
          color: "#FF0000",
        },
        {
          val: 10800,
          range_text: "9450 to 10800",
          name: "9450 to 10800",
          color: "#FFA62D",
        },
        {
          val: 11340,
          range_text: "10800 to 11340",
          name: "10800 to 11340",
          color: "#FFFF00",
        },
        {
          val: 12150,
          range_text: "11340 to 12150",
          name: "11340 to 12150",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 12150",
          name: "More than 12150",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S36") {
      return [
        {
          val: 7500,
          range_text: "Less than 7500",
          name: "Less than 7500",
          color: "#FF0000",
        },
        {
          val: 8125,
          range_text: "7500 to 8125",
          name: "7500 to 8125",
          color: "#FFA62D",
        },
        {
          val: 8750,
          range_text: "8125 to 8750",
          name: "8125 to 8750",
          color: "#FFFF00",
        },
        {
          val: 9375,
          range_text: "8750 to 9375",
          name: "8750 to 9375",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 9375",
          name: "More than 9375",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S9") {
      return [
        {
          val: 6250,
          range_text: "Less than 6250",
          name: "Less than 6250",
          color: "#FF0000",
        },
        {
          val: 6875,
          range_text: "6250 to 6875",
          name: "6250 to 6875",
          color: "#FFA62D",
        },
        {
          val: 7500,
          range_text: "6875 to 7500",
          name: "6875 to 7500",
          color: "#FFFF00",
        },
        {
          val: 8125,
          range_text: "7500 to 8125",
          name: "7500 to 8125",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 8125",
          name: "More than 8125",
          color: "#044C05",
        },
      ];
    } else if (parent_code === "C91S19") {
      return [
        {
          val: 5500,
          range_text: "Less than 5500",
          name: "Less than 5500",
          color: "#FF0000",
        },
        {
          val: 5940,
          range_text: "5500 to 5940",
          name: "5500 to 5940",
          color: "#FFA62D",
        },
        {
          val: 6380,
          range_text: "5940 to 6380",
          name: "5940 to 6380",
          color: "#FFFF00",
        },
        {
          val: 6820,
          range_text: "6380 to 6820",
          name: "6380 to 6820",
          color: "#33FF00",
        },
        {
          val: 99999,
          range_text: "More than 6820",
          name: "More than 6820",
          color: "#044C05",
        },
      ];
    }
  }

  return base_categories;
}

//Function to get available dates for all params in paramsDict and insert in respective params.
export async function getAvlDates(selectedAggLevel) {
  var param_arr = Object.keys(paramsDict);
  console.log("pARAM ARR", param_arr);

  //Fetching dates for all params
  var dates = await get_available_dates({
    geoentity_source_id: selectedAggLevel.id,
    params: param_arr.join(";"),
    from_time: "1505503800",
  });

  console.log("Dates are", dates);

  for (var [param_id, dt] of Object.entries(dates)) {
    //Check if atleast one date is available
    if (dt.length >= 1) {
      dt.sort((a, b) => b - a);
      let currentDateOptions = [];
      dt.forEach((value) => {
        if (isFinite(value)) {
          //Get unix timestamp to yyyy-mm-dd format
          let label = dateToYYYYMMDDString(value);
          currentDateOptions.push({
            lbl: label,
            val: value,
            dtstr: label.replace("-", "").replace("-", ""),
          });
        }
      });

      //set the selected date
      paramsDict[param_id].avlDateOptions = currentDateOptions;
      paramsDict[param_id].selectedDate = currentDateOptions[0];

      console.log("Selected param and date", paramsDict);
    }
  }
}
