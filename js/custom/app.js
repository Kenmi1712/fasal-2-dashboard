import { crop } from "./crop.js";
import { getAvlDates, paramsDict, get_color_ramp } from "./params.js";
import { buildGSLayer, buildGsLabelLayer } from "./gs-ol-0.3.js";
import {
  get_geoentity_param_values,
  get_geoentity_otf_param_values,
  get_chart_series,
  get_geoentities,
} from "./gs-client-0.3.js";

import {
  showBarChartForSeries,
  // showPieChartForSeries,
  showTrendForSeries,
  showBarChart,
} from "./chart.js";
// import { map, initMap } from "./map.js";

const { jsPDF } = window.jspdf;

let aggLevels = [
  {
    lbl: "State",
    val: "State",
    id: 2,
  },
  {
    lbl: "District",
    val: "District",
    id: 3,
  },
];

let indiaPrefix = "C91";
let models = [
  {
    lbl: "Semi-Physical",
    val: "Semi-Physical",
    id: 1,
  },
];

let property_path_dict = {
  115: "value.mean",
  117: "value.mean",
  118: "value.mean",
  119: "value.nodata",
  60003: "value",
  60004: "value",
  60005: "value",
  225: "value.mean",
  227: "value.mean",
  228: "value.mean",
  60023: "value",
  60024: "value",
  60025: "value",
  335: "value.mean",
  337: "value.mean",
  338: "value.mean",
  60033: "value",
  60034: "value",
  60035: "value",
  445: "value.mean",
  447: "value.mean",
  448: "value.mean",
  60043: "value",
  60044: "value",
  60045: "value",
};

let currentlayer = null;

const NUM_HISTOGRAM_BINS = 24;

function getLayerForParamCommon(param, selectedAggLevel, selectedState) {
  const yyyymmdd_date = param.selectedDate.lbl.split("-").join("");
  let color_map, color_ramp, zIndex;
  let local_param_id = param.paramId;
  let source_id = selectedAggLevel.id;
  let param_id_arr = "";
  let timestamp = param.selectedDate.val;
  let args = yyyymmdd_date;
  let otf = param.isDerivedParam;
  let aux = 0;
  let all_entities = 0;
  let geoentity_aux_filter = "";
  let prefix = param.prefix ? param.prefix : indiaPrefix;

  if (param.isDerivedParam) {
    timestamp = parseInt(dateToUnit(param.selectedDate.val)) - 19800;
  }
  // if (selectedAggLevel == "2"){
  //   prefix = "C91"
  // }

  if (
    param.paramId == "60003" ||
    param.paramId == "60004" ||
    param.paramId == "60005" ||
    param.paramId == "60023" ||
    param.paramId == "60024" ||
    param.paramId == "60025" ||
    param.paramId == "60033" ||
    param.paramId == "60034" ||
    param.paramId == "60035" ||
    param.paramId == "60043" ||
    param.paramId == "60044" ||
    param.paramId == "60045"
  ) {
    args = args + ";static";
  }

  color_ramp = get_color_ramp(param, selectedState);
  console.log("Color ramp is", color_ramp);

  const layer = buildGSLayer({
    source_id: source_id,
    param_id: local_param_id,
    prefix: prefix,
    // highlight_prefix: "C91",
    highlight_prefix: selectedState.val == "ALLD" ? "C91" : selectedState.val,
    yyyymmdd_date: yyyymmdd_date,
    timestamp: timestamp,
    args: args,
    zIndex: 1,
    property_path: property_path_dict[local_param_id]
      ? property_path_dict[local_param_id]
      : "",
    color_map: color_map,
    color_ramp: color_ramp,
    otf: otf,
    aux: aux,
    all_entities: all_entities,
    styleFunction: "",
    geoentity_aux_filter: "",
  });
  // console.log("Geod aux filter:::",geoentity_aux_filter);

  return layer;
}

// getting data from url and converting response to uniform format of an array with a mandatory val property because calling methods of this function expect a val property
// in future if there is new source of data which does not have mean property we will create condition base on param
async function getParameterValuesAsync(state, param, selectedAggLevel, bar) {
  let prefix = state.val == "ALLD" ? indiaPrefix : state.val + "D";

  let data = [];
  let from_time = param.selectedDate.val;
  console.log("From time", from_time);
  let to_time = param.selectedDate.val;

  if (selectedAggLevel.id == 2) {
    console.log("SEleted add level 2");
    from_time = "1517048200";
    to_time = "1827548200";
    prefix = state.val;
  }
  if (bar && selectedAggLevel.id == 2) {
    prefix = "C91";
  }

  let response = "";
  let property_path = property_path_dict[param.paramId]
    ? property_path_dict[param.paramId]
    : "";
  let source_id = selectedAggLevel.id;
  console.log(" Selected source id", source_id);
  let aux = "";
  let args, mean;
  let geoentity_aux_filter = "";
  console.log("From time and to time", from_time, to_time);
  //Set different parameters attributes
  let local_param_id = param.paramId;
  if (!param.isDerivedParam) {
    response = await get_geoentity_param_values({
      geoentity_source_id: source_id,
      prefix: prefix,
      params: local_param_id,
      aux: aux,
      from_time: from_time,
      to_time: to_time,
      geoentity_aux_filter: geoentity_aux_filter,
    });
  } else {
    args = param.selectedDate.lbl;
    response = await get_geoentity_otf_param_values({
      geoentity_source_id: selectedAggLevel.id,
      prefix: prefix,
      params: local_param_id,
      args: args + ";static",
      timestamp: param.selectedDate.val,
    });
  }

  let parent_name = "";
  console.log(" Response is", response);

  if (selectedAggLevel.id == 2 && !param.isDerivedParam) {
    let paramValuesData = response[state.val]["param_values"][local_param_id];
    console.log("Param data is ", paramValuesData);
    for (let dt in paramValuesData) {
      // console.log("Dt os", dt);

      let val = paramValuesData[dt]["value"]["mean"];
      let objectToPush = {
        date: dt,
        mean: paramValuesData[dt]["value"]["mean"],
        name: capitalizeFirstLetterOfEachWord(response[state.val]["name"]),
        paramId: local_param_id,
        paramName: param.displayName,
        val: paramValuesData[dt]["value"]["mean"],
      };
      data.push(objectToPush);
    }

    console.log("23 Nov object Data is ", data);
  }

  for (var geoentity_id in response) {
    let tableVal = {};

    mean = response[geoentity_id]["param_values"][local_param_id];
    parent_name = response[geoentity_id]["parent_name"];

    if (property_path == "value.mean") {
      mean = mean[param.selectedDate.val]["value"]["mean"];
    } else if (property_path == "") {
      mean = mean ? Object.values(mean)[0] : mean;
    } else {
      args = args + ";static";
      var paths = property_path.split(".");
      // console.log('param.selectedDate.val',param.selectedDate.val,mean);
      let timestamp = parseInt(dateToUnit(param.selectedDate.val)) - 19800;
      // console.log("mean",Object.keys(mean)[0], "date", param.selectedDate.val, timestamp );

      if (mean != null || mean != undefined) {
        if (
          param.paramId == "60003" ||
          param.paramId == "60004" ||
          param.paramId == "60005" ||
          param.paramId == "60023" ||
          param.paramId == "60024" ||
          param.paramId == "60025" ||
          param.paramId == "60033" ||
          param.paramId == "60034" ||
          param.paramId == "60035" ||
          param.paramId == "60043" ||
          param.paramId == "60044" ||
          param.paramId == "60045"
        ) {
          args = args + ";static";
          console.log("mean", mean[Object.keys(mean)[0]][paths[0]]);

          mean = mean[Object.keys(mean)[0]][paths[0]];
        } else {
          mean = mean[timestamp][paths[0]];
        }
      }

      //Code for adding extra cols in table
      if (mean != null || mean != undefined) {
        let paramValKeys = Object.keys(mean);

        if (paramValKeys.length > 0) {
          paramValKeys.forEach((x) => {
            for (var pi = 1; pi < paths.length; pi++) {
              if (x !== paths[pi])
                tableVal[property_path_display_name[x]] = mean[x];
            }
          });
        }
      }
      for (var pi = 1; pi < paths.length; pi++) {
        mean = mean[paths[pi]];
      }
    }
    let auxdata = {};
    if (response[geoentity_id].auxdata) {
      auxdata = response[geoentity_id].auxdata;
    }
    let objectToPush = {
      date: param.selectedDate.val,
      id: geoentity_id,
      mean: mean,
      name: capitalizeFirstLetterOfEachWord(response[geoentity_id]["name"]),
      paramId: local_param_id,
      paramName: param.displayName,
      val: mean,
      parent_name: parent_name,
      auxdata: auxdata,
    };
    if (Object.keys(tableVal).length > 0) {
      objectToPush["tableValFromResponse"] = tableVal;
    }

    data.push(objectToPush);
  }

  console.log("Data issssssssss", data);
  return data;
}

// get category for value based on parameter category
function getCategoryForValue(param, val) {
  // default matcher is max_val_matcher
  var matcher = (vl, ctval) => vl <= ctval;

  // if categorical_string then use equal for comparison otherwise use default matcher
  matcher =
    param.param_type == "categorical_string"
      ? (vl, ctvl) => vl == ctvl
      : matcher;

  for (var i = 0; i < param.categories.length; i++) {
    if (matcher(val, param.categories[i].val)) {
      return param.categories[i];
    }
  }
  return param.categories[param.categories.length - 1];
}

// construct highcharts series required for pie chart and counter data for counter tiles
function getCategoryPercentageSeriesForParam(
  param,
  selectedAggLevel,
  returned_data
) {
  let stateNames = "";
  // create an empty series object which will be used to create pie chart
  var series = {
    name: param.chart.series_name,
    colorByPoint: true,
    data: [],
  };

  var invalid_data = [];

  // filter out invalid data if invalid value is specified keep it in array for later use when creating counter tiles data at the end of this method
  if (param.invalidVal) {
    invalid_data = returned_data.filter((o) => o.val == param.invalidVal);
    returned_data = returned_data.filter((o) => o.val != param.invalidVal);
  }

  // filter out invalid data based on range if defined
  if (param.valid_range) {
    invalid_data = invalid_data.concat(
      returned_data.filter(
        (o) =>
          o.val < param.valid_range[0] ||
          o.val > param.valid_range[1] ||
          o.val === null
      )
    );
    returned_data = returned_data.filter(
      (o) => o.val >= param.valid_range[0] && o.val <= param.valid_range[1]
    );
  }

  // push zero count value (y) for each category of the parameter

  for (var i = 0; i < param.categories.length; i++) {
    series.data.push({
      tooltip: " (" + param.categories[i].range_text + ")",
      name: param.categories[i].name,
      category: param.categories[i],
      y: 0,
      color: param.categories[i].color,
      tableData: [],
    });
  }

  // loop over data and increment count for first category that matches
  for (var j = 0; j < returned_data.length; j++) {
    // get value of data item
    var val = Number.NaN;

    // if param is not categorical_string then convert value to float
    val =
      param.param_type == "categorical_string"
        ? returned_data[j].val
        : parseFloat(returned_data[j].val);

    if (param.auxDataFormatterStCode) {
      stateNames = param.auxDataFormatterStCode(returned_data[j].auxdata);
    }

    // if value is not a number and param is not categorical_string then skip this data item
    if (isNaN(val) && param.param_type != "categorical_string") {
      continue;
    }

    //loop over categories and increment count for first category that matches
    for (var i = 0; i < param.categories.length; i++) {
      // default matcher is max_val_matcher
      var matcher = (vl, ctval) => vl <= ctval;

      // if categorical_string then use equal for comparison otherwise use default matcher
      matcher =
        param.param_type == "categorical_string"
          ? (vl, ctvl) => vl == ctvl
          : matcher;

      // increment count for first category that matches then break because categoreis are defined by max value

      if (matcher(val, param.categories[i].val)) {
        series.data[i].y = series.data[i].y + 1;

        var tableval = val;

        if (param.tableValueFormatter) {
          tableval = param.tableValueFormatter(val);
        }

        // console.log("Returned data name is", returned_data[j]);
        console.log("28-04 returned data issss", returned_data);

        if (
          param.paramId == "115" ||
          param.paramId == "117" ||
          param.paramId == "118" ||
          param.paramId == "225" ||
          param.paramId == "227" ||
          param.paramId == "228" ||
          param.paramId == "335" ||
          param.paramId == "337" ||
          param.paramId == "338" ||
          param.paramId == "60003" ||
          param.paramId == "60023" ||
          param.paramId == "60033" ||
          param.paramId == "60043" ||
          param.paramId == "445" ||
          param.paramId == "447" ||
          param.paramId == "448"
        ) {
          series.data[i].tableData.push({
            statecode: returned_data[j].id,
            state: stateNames
              ? stateNames
              : returned_data[j] && returned_data[j].id
                ? stateNameByStateCode(returned_data[j].id.split("D")[0])
                : null,
            parent_name: returned_data[j].parent_name,
            name: returned_data[j].name,
            val: tableval.toFixed(2),
            tableValFromResponse: returned_data[j].tableValFromResponse,
          });
        } else {
          series.data[i].tableData.push({
            statecode: returned_data[j].id,
            state: stateNames
              ? stateNames
              : stateNameByStateCode(returned_data[j].id.split("D")[0]),
            parent_name: returned_data[j].parent_name,
            name: returned_data[j].name,
            val: Math.round(tableval),
            tableValFromResponse: returned_data[j].tableValFromResponse,
          });
        }
        break;
      }
    }
  }

  // copy data to counterData for counter tiles as vue data variable for binding

  app.counterData = JSON.parse(JSON.stringify(series.data));

  var invalidCounterData = null;

  var totalCounterData = null;

  // add invalid data count to counterData if there is invalid count
  if (invalid_data.length > 0) {
    invalidCounterData = {
      tooltip: " (" + param.invalidVal + ")",
      name: param.nodata_label ? param.nodata_label : "No Data",
      y: 0,
      color: "#00000000",
      tableData: [],
      category: { name: "No Data", range_text: "" },
    };
    app.counterData.push(invalidCounterData);
  }

  // loop over invalid data and increment count
  for (var j = 0; j < invalid_data.length; j++) {
    invalidCounterData.y++;

    // get value of data item
    var val = Number.NaN;

    // if param is not categorical_string then convert value to float
    val =
      param.param_type == "categorical_string"
        ? invalid_data[j].val
        : parseFloat(invalid_data[j].val);

    var tableval = val;

    if (param.tableValueFormatter) {
      tableval = param.tableValueFormatter(val);
    }
    // console.log("return data on 28-04",returned_data[j].id);

    invalidCounterData.tableData.push({
      statecode: invalid_data[j].id,
      // state: stateNameByStateCode(invalid_data[j].id.split("D")[0]),
      state: stateNames
        ? stateNames
        : stateNameByStateCode(returned_data[j].id.split("D")[0]),
      name: invalid_data[j].name,
      val: "no data",
    });
  }

  console.log("Apppppppppp", app.counterData);

  var total_count = 0;
  var mergedTableData = [];
  app.counterData.forEach((item) => {
    // item.y++;
    total_count += item.y;
    mergedTableData = mergedTableData.concat(item.tableData);
  });
  totalCounterData = {
    tooltip: "ALL",
    name: "All",
    y: total_count,
    color: "#808080",
    tableData: mergedTableData,
    category: { name: "All", range_text: "ALL" },
  };
  app.counterData.push(totalCounterData);

  console.log("totaalllllllll", total_count, mergedTableData);
  console.log("total counterrrrr", totalCounterData);

  // var total_count = 0
  // for (let i=0; i<= app.counterData.length;i++){
  //   console.log("y datttttaaaaaaa",app.counterData[i])
  //   var y_data = app.counterData[i]
  //   total_count += parseInt(y_data)
  //   console.log("counttttttttttt", total_count);
  // }
  // console.log("counttttttttttt123", total_count);

  return series;
}

var map = null;
// let map = '';
function initMap() {
  map = new ol.Map({
    target: "map",

    layers: [refLayers.state_layer, refLayers.district_layer],
    view: new ol.View({
      projection: "EPSG:4326",
      // center: [78.9629, 22.5937],
      center: [76.99, 28.41],
      zoom: 12,
      padding: [0, window.innerWidth < 1024 ? 0 : 700, 0, 0],
    }),
  });

  map.addControl(new ol.control.ScaleLine());

  map.on("click", async function (evt) {
    console.log("Evt is", evt, evt.coordinate[0], evt.coordinate[1]);
    let lon = evt.coordinate[0];
    let lat = evt.coordinate[1];
    let feature_array = [];
    var feature = "";
    feature = map.forEachFeatureAtPixel(evt.pixel, function (feature) {
      return feature;
    });
    // console.log("featuree is", feature);

    var may1timestamp = 1617235200000;
    var may1date = new Date(may1timestamp);
    if (!app.selectedParam.isDerivedParam) {
      var serverdat = await get_geoentity_param_values({
        geoentity_source_id: app.selectedAggLevel.id,
        prefix: feature.get("geoentity_id"),
        params: app.selectedParam.paramId,
        from_time: may1date.getTime() / 1000,
        to_time: parseInt(new Date().getTime() / 1000) + 1,
      });
      console.log("dataaaaaa of derverdat issss:", serverdat);

      let transformed = [];

      let regionKey = Object.keys(serverdat)[0];
      let regionData = serverdat[regionKey];
      let paramId = Object.keys(regionData.param_values)[0];

      let groupedData = {};
      let uniqueDates = new Set();

      // Process timestamps
      console.log("crop is 23-07",app.selectedCrop?.id?.toLowerCase());
      
      Object.entries(regionData.param_values[paramId]).forEach(
        ([timestamp, data]) => {
          let date = new Date(parseInt(timestamp) * 1000);
          let month = date.getMonth();

          let cropId = app.selectedCrop?.id?.toLowerCase();
          let isMustardOrWheat = cropId === "mustard" || cropId === "wheat";

          let cropYear;

          if (isMustardOrWheat) {
            // Mustard/Wheat crop year logic: Sep–May as previous year
            if (month >= 5 && month <= 7) return; // Skip Jun–Aug
            cropYear = month >= 8 ? date.getFullYear() : date.getFullYear() - 1;
          } else {
            // Default: use normal calendar year
            cropYear = date.getFullYear();
          }

          // Normalize to fixed dd-MM for x-axis
          let norm;

          if (isMustardOrWheat) {
            let baseYear = month >= 8 ? 1970 : 1971;
            norm = new Date(baseYear, month, date.getDate()).getTime();

            // Optional: leap year adjustment
            if (
              date.getFullYear() % 4 === 0 &&
              (date.getFullYear() % 100 !== 0 || date.getFullYear() % 400 === 0)
            ) {
              norm += 24 * 60 * 60 * 1000 * 2;
            } else {
              norm += 24 * 60 * 60 * 1000;
            }
          } else {
            // Default crops: use actual timestamp (preserve true time series)
            norm = new Date(date.getFullYear(), month, date.getDate()).getTime();
          }


          uniqueDates.add(norm);

          if (!groupedData[cropYear]) groupedData[cropYear] = [];
          groupedData[cropYear].push([norm, data.value.mean]);
        }
      );



      // Sort unique dates in order
      let xCategories = Array.from(uniqueDates).sort((a, b) => a - b);

      // Format series for Highcharts
      let series = Object.keys(groupedData).map((year) => ({
        name: year,
        data: groupedData[year].sort((a, b) => a[0] - b[0]),
      }));

      // Chart Title
      let title = `${regionData.name}, ${regionData.parent_name}`;

      // Highcharts Config
      app.isIndividualTrend = true;

      // Determine if selected crop is mustard or wheat
      let cropId = app.selectedCrop?.id?.toLowerCase();
      let isMustardOrWheat = cropId === "mustard" || cropId === "wheat";

      // Set xAxis min and max if needed
      // Set xAxis min and max if needed
      let xAxisMin = null;
      let xAxisMax = null;

      if (isMustardOrWheat) {
        // Since you normalized all x-axis dates to year 1970, use that here
        xAxisMin = Date.UTC(1970, 8, 1); // 1 Sep 1970
        xAxisMax = Date.UTC(1971, 4, 31, 23, 59, 59); // 31 May 1971
      }


      Highcharts.chart("trendChart", {
        chart: {
          type: "spline",
        },
        title: {
          text: title,
        },
        xAxis: {
        type: "datetime",
        min: isMustardOrWheat ? xAxisMin : null,
        max: isMustardOrWheat ? xAxisMax : null,
        labels: {
          formatter: function () {
            let date = new Date(this.value);
            return (
              date.getDate().toString().padStart(2, "0") +
              "-" +
              date.toLocaleString("default", { month: "short" })
            );
          },
        },
        title: {
          text: "Date (dd-MMM)",
          style: { fontWeight: "bold" },
        },
      },
        yAxis: {
          title: {
            text: "Mean",
            style: { fontWeight: "bold" },
          },
        },
        tooltip: {
          shared: true,
          xDateFormat: "%d-%b",
        },
        series: series,
      });


    }

    // var geoentity_id = feature.get("geoentity_id");
    // var geoentity_name = feature.get("name");

    // var state_code = geoentity_id.substring(0, 6);
    // state_code = state_code.replace("D", "");
    // var state_name = stateNameByStateCode(state_code);
    // var geoentity_parent_name = feature.get("parent_name");
    // console.log("geoentity_parent_name", geoentity_parent_name);
    // var mean = feature.get("mapvalue");
    // var popover = document.createElement("div");
    // var param_value = feature.get("param_value");
    // var mean_formatted = mean;
  });

  map.on("singleclick", async function (evt) {
    var feature = "";
    if (!app.selectedParam.isDerivedParam ) {
      var serverdat = await get_geoentity_param_values({
        geoentity_source_id: app.selectedAggLevel.id,
        prefix: feature.get("geoentity_id"),
        params: app.selectedParam.paramId,
        from_time: may1date.getTime() / 1000,
        to_time: parseInt(new Date().getTime() / 1000) + 1,
      });
      console.log("serverdat from primaryyy isssssss", serverdat);
    } else {
      feature = map.forEachFeatureAtPixel(evt.pixel, function (feature) {
        return feature;
      });

      var serverdat = await get_geoentity_otf_param_values({
        geoentity_source_id: app.selectedAggLevel.id,
        prefix: feature.get("geoentity_id"),
        params: app.selectedParam.paramId,
        args: app.selectedParam.selectedDate.lbl,
      });
      console.log("serverdat from otf isssssss", serverdat);
    }
  });
}

function getTrendSeriesForParam(param, data) {
  let series = {
    name: param.chart.series_name,
    colorByPoint: true,
    yAxisName: "mean",
    data: [],
  };

  //let da
  let data_length = data.length;
  console.log("DATA length", data_length, data);
  for (let i = 0; i < data_length; i++) {
    console.log("Dtae", data[i]);
    series.data.push([data[i].date * 1000, data[i].mean]);
  }

  return series;
}

//construct highcharts series required for bar chart with histogram
function getHistogramSeriesForParam(param, selectedAggLevel, returned_data) {
  var invalid_data = [];
  // filter out invalid data if invalid value is specified keep it in array for later use when creating counter tiles data at the end of this method
  if (param.invalidVal) {
    invalid_data = returned_data.filter((o) => o.val == param.invalidVal);
    returned_data = returned_data.filter((o) => o.val != param.invalidVal);
  }

  var binValues = [];

  // if histogram_from_category is true generate bins based on categories

  if (
    param.histogram_from_category ||
    param.param_type == "categorical_string"
  ) {
    // push binValues based on categories
    for (var i = 0; i < param.categories.length; i++) {
      if (!param.categories[i].hide_histogram) {
        binValues.push(param.categories[i].val);
      }
    }
    console.log("Binvalues are ", binValues);
  } else {
    var min = 9999;
    var max = -9999;

    if (param.valid_range) {
      invalid_data = invalid_data.concat(
        returned_data.filter(
          (o) => o.val < param.valid_range[0] || o.val > param.valid_range[1]
        )
      );
      returned_data = returned_data.filter(
        (o) => o.val >= param.valid_range[0] && o.val <= param.valid_range[1]
      );
      min = param.valid_range[0];
      max = param.valid_range[1];
      console.log("oooooooooooo vallllllllll", returned_data);
    } else {
      // get min and max value of data
      min = Math.min.apply(
        Math,
        returned_data.map(function (o) {
          return o.val;
        })
      );
      max = Math.max.apply(
        Math,
        returned_data.map(function (o) {
          return o.val;
        })
      );
      console.log("oooooooooooo vallllllllll elseee", returned_data);
    }

    if (param.histogram_range) {
      min = param.histogram_range[0];
      max = param.histogram_range[1];
    }

    // generate NUM_HISTOGRAM_BINS between min and max
    for (
      var i = min;
      i < max - (max - min) / (NUM_HISTOGRAM_BINS * 2);
      i += (max - min) / NUM_HISTOGRAM_BINS
    ) {
      binValues.push(i + (max - min) / NUM_HISTOGRAM_BINS);
    }

    console.log("Binvalues are ", binValues);
  }

  // create an empty series object which will be used to create bar chart
  var series = {
    name: param.chart.series_name,
    colorByPoint: true,
    data: [],
  };

  // push zero count value (y) for each bin
  for (var i = 0; i < binValues.length; i++) {
    console.log("Number of bins", binValues.length);
    var binName = null;
    var tooltip = null;

    if (
      param.histogram_from_category ||
      param.param_type == "categorical_string"
    ) {
      binName = param.categories[i].range_text;
      tooltip = " (" + param.categories[i].range_text + ")";
    } else {
      if (param.tableValueFormatter) {
        binName =
          param.tableValueFormatter(
            binValues[i] - (max - min) / NUM_HISTOGRAM_BINS
          ) +
          " - " +
          param.tableValueFormatter(binValues[i]);
        tooltip =
          " (" +
          param.tableValueFormatter(
            binValues[i] - (max - min) / NUM_HISTOGRAM_BINS
          ) +
          " - " +
          param.tableValueFormatter(binValues[i]) +
          ")";
      } else {
        binName =
          (binValues[i] - (max - min) / NUM_HISTOGRAM_BINS).toFixed() +
          " - " +
          binValues[i].toFixed();
        tooltip =
          " (" +
          (binValues[i] - (max - min) / NUM_HISTOGRAM_BINS).toFixed() +
          " - " +
          binValues[i].toFixed() +
          ")";
      }
    }

    series.data.push({
      name: binName,
      tooltip: tooltip,
      y: 0,
      color: getCategoryForValue(param, binValues[i]).color,
      borderColor: "black",
      borderWidth: 0.5,
    });
  }

  // loop over returned_data and increment value for each bin that matches
  for (var j = 0; j < returned_data.length; j++) {
    var val = parseFloat(returned_data[j].val);

    // get value of data item
    var val = Number.NaN;

    // if param is not categorical_string then convert value to float
    val =
      param.param_type == "categorical_string"
        ? returned_data[j].val
        : parseFloat(returned_data[j].val);

    // if value is not a number and param is not categorical_string then skip this data item

    if (isNaN(val) && param.param_type != "categorical_string") {
      continue;
    }

    //loop over categories and increment count for first category that matches
    for (var i = 0; i < binValues.length; i++) {
      // if param is categorical then we need to check if val is equal to category val and then icrement count
      if (param.param_type == "categorical_string") {
        if (val == binValues[i] || i == binValues.length - 1) {
          series.data[i].y = series.data[i].y + 1;
          break;
        }
      } else {
        // incremente count for first category that matches then break because categoreis are defined by max value
        if (
          val <= binValues[i] ||
          (!param.histogram_exclude_out_of_range && i == binValues.length - 1)
        ) {
          series.data[i].y = series.data[i].y + 1;
          break;
        }
      }
    }
  }
  console.log("seriess from get histogram:::::::::", series);

  return series;
}

function getYoYSeries(data, paramId) {
  const sept_id = ['335', '337', '338', '445', '447', '448'];
  const isSeptToMay = sept_id.includes(paramId);

  const yeardata = {};

  for (let i = 0; i < data.length; i++) {
    const unixTimestamp = data[i]["date"];
    const date = new Date(unixTimestamp * 1000); // Correct to ms
    const actualYear = date.getFullYear();
    const month = date.getMonth(); // 0 = Jan, 8 = Sept

    let seasonYear;

    if (isSeptToMay) {
      if (month >= 8 && month <= 11) {
        // Sept to Dec → same year
        seasonYear = actualYear;
      } else if (month >= 0 && month <= 4) {
        // Jan to May → belongs to previous year's season
        seasonYear = actualYear - 1;
      } else {
        // June to August → ignore
        continue;
      }
    } else {
      seasonYear = actualYear; // Calendar year
    }

    // Keep original timestamp in milliseconds
    const timestamp = unixTimestamp * 1000;

    const yearStr = seasonYear.toString();
    if (!yeardata[yearStr]) {
      yeardata[yearStr] = [];
    }

    yeardata[yearStr].push({ x: timestamp, y: data[i]["mean"], date: yearStr });
  }

  // Construct Highcharts series
  const series = [];
  const yearKeys = Object.keys(yeardata).sort();

  for (let yki = 0; yki < yearKeys.length; yki++) {
    const lwidth = yearKeys.length - yki < 2 ? 6 : 2;
    series.push({
      type: "spline",
      name: yearKeys[yki],
      data: yeardata[yearKeys[yki]],
      tooltip: {
        xDateFormat: "%d-%b",
        pointFormat: "{point.date} - Mean: {point.y:.2f}<br>"
      },
      marker: { enabled: true, radius: 4 },
      lineWidth: lwidth,
      visible: true
    });
  }

  return series;
}




export function sBarChart(param, data) {
  console.log("Bardata", data);

  // const filterData = data.filter(d => d.mean !== null);
  // const series_bar = filterData.map(d => ({
  //   name: d.name,
  //   y:d.mean
  // }));

  // console.log("serieeesssss of barrr", series_bar);

  // return series_bar;

  let series_bar = [];
  for (let i = 0; i < data.length; i++) {
    const d = data[i];

    if (d.mean !== null) {
      var bar_series = {
        name: d.name,
        y: parseInt(d.mean),
        id: d.id,
        color: getCategoryForValue(param, parseInt(d.mean)).color,
      };

      // console.log('bar series pushed',bar_series)

      series_bar.push(bar_series);
    }
  }
  return series_bar;
}

// map and chart display functions

async function showParameterChart(state, param, selectedAggLevel) {
  let returned_data = null;
  console.log(`28Feb selected aag level`, selectedAggLevel);
  returned_data = await getParameterValuesAsync(state, param, selectedAggLevel);

  let trend_data = await getParameterValuesAsync(state, param, {
    lbl: "State",
    val: "State",
    id: 2,
  });
  //selectedAgglevel is 2 for state. Trend is displayed for state level
  let bar_data = await getParameterValuesAsync(state, param, {
    lbl: "District",
    val: "District",
    id: 3,
  });

  let bar_data_s = await getParameterValuesAsync(
    state,
    param,
    {
      lbl: "State",
      val: "State",
      id: 2,
    },
    "bar"
  );

  console.log("28Feb getting chart data:::::::::", bar_data_s);

  let trend_data_dist = await getParameterValuesAsync(state, param, {
    lbl: "District",
    val: "District",
    id: 3,
  });

  console.log("23 Nov:-Retuened data  ", state, returned_data, trend_data);

  var percent_series = getCategoryPercentageSeriesForParam(
    param,
    selectedAggLevel,
    returned_data,
    state
  );

  // showPieChartForSeries(param.chart.title, "Precentage", percent_series);

  var hitogram_series = getHistogramSeriesForParam(
    param,
    selectedAggLevel,
    returned_data,
    state
  );

  // let trend_series = getTrendSeriesForParam(param, trend_data);
  const paramId = param.paramId;
  let trend_series = getYoYSeries(trend_data,paramId);
  let trend_series_dist = getYoYSeries(trend_data_dist);
  let sept_id = ['335', '337', '338', '445', '447', '448'];
  const fixRange = sept_id.includes(param.paramId);
  console.log("param id issssssssss",param.paramId);
  

  if (sept_id.includes(param.paramId)) {
    // param.paramId is in the list
    showTrendForSeries(param.displayName, trend_series, fixRange);
  } else {
    showTrendForSeries(param.displayName, trend_series);
  }



  

  showTrendForSeries(param.displayName, trend_series);

  console.log(" trend series is", trend_series);

  if (selectedAggLevel.id == "2") {
    console.log("selected aggglevel", selectedAggLevel);
    console.log(`28Feb Bar data is`, bar_data_s);
    let bar_series = sBarChart(param, bar_data_s);
    console.log("barrrrr seriesssss", bar_series);
    showBarChart(param.displayName, bar_series, state);
  } else {
    let bar_series = sBarChart(param, bar_data);
    console.log("barrrrr seriesssss", bar_series);

    showBarChart(param.displayName, bar_series);
  }

  showBarChartForSeries(param.chart.title, "Histogram", hitogram_series);
  app.dataPending = false;
  app.$forceUpdate();
}


// // Clipping function
// function clipLayerIfRequired(layerToClip, clippingLayer) {
//   if (!clippingLayer) return;

//   const style = new ol.style.Style({
//     fill: new ol.style.Fill({ color: 'black' }), // Clipping mask
//   });

//   // Postrender clipping logic
//   const postrenderHandler = function (event) {
//     const vectorContext = ol.render.getVectorContext(event);
//     const ctx = event.context;
//     ctx.save();
//     ctx.globalCompositeOperation = 'destination-in';

//     clippingLayer.getSource().forEachFeature((feature) => {
//       vectorContext.drawFeature(feature, style);
//     });

//     ctx.restore();
//   };

//   // Remove any existing postrender listener
//   if (layerToClip.__clippingHandler) {
//     layerToClip.un('postrender', layerToClip.__clippingHandler);
//   }

//   // Attach new postrender
//   layerToClip.on('postrender', postrenderHandler);
//   layerToClip.__clippingHandler = postrenderHandler;

//   // Force re-render
//   layerToClip.changed();
// }




// Show selected param on map with clipping
async function showParamOnMap(state, param, selectedAggLevel, resetZoom) {
  if (currentlayer != null) {
    map.removeLayer(currentlayer);
  }

  const updatedLayer = getLayerForParamCommon(param, selectedAggLevel, state);
  if (updatedLayer) {
    map.addLayer(updatedLayer);
    currentlayer = updatedLayer;
  }

  const extent = [
    state_extents[state.val].left - 1,
    state_extents[state.val].bottom - 1,
    state_extents[state.val].right + 1,
    state_extents[state.val].top + 1,
  ];
  if (resetZoom === true) {
    map.getView().fit(extent, {
      size: map.getSize(),
      maxZoom: 12,
    });
  }

  // Skip clipping for ALLD
  // 🟡 Skip clipping if ALL STATES selected
  if (state.val === "ALLD") return;

  // 🔄 Generate filename
  const filenameOverrides = {
    "UTTAR PRADESH": "UTTARPRADESH",
    "JAMMU & KASHMIR": "JAMMU AND KASHMIR",
    "CHHATTISGARH": "CHHATISGARH",
  };

  let rawName = state.capname?.replace("(State)", "").trim().toUpperCase();
  if (filenameOverrides[rawName]) rawName = filenameOverrides[rawName];

  const geojsonPath = `assets/geojson/STATE_${rawName}.geojson`;


  try {
    const response = await fetch(geojsonPath);
    const geojsonData = await response.json();

    const vectorSource = new ol.source.Vector({
      features: new ol.format.GeoJSON().readFeatures(geojsonData, {
        featureProjection: 'EPSG:4326',
      }),
    });

    const clippingLayer = new ol.layer.Vector({ source: vectorSource });

    // ✅ Clip current data layer
    clipLayerIfRequired(currentlayer, clippingLayer);

    // ✅ Clip WMS state and district layers if needed
    clipLayerIfRequired(refLayers.state_layer, clippingLayer);
    clipLayerIfRequired(refLayers.district_layer, clippingLayer);

    // Optional: for testing, show the clipping polygon
    // map.addLayer(clippingLayer);

    currentlayer.changed();
  } catch (err) {
    console.error(`❌ Failed to load clipping GeoJSON: ${geojsonPath}`, err);
  }
}




let app = new Vue({
  el: "#app",
  data: {
    trend_data: "",
    aggLevels: aggLevels,
    selectedAggLevel: aggLevels[1],
    isDesktop: true,
    crop: crop,
    selectedCrop: crop["rice"],
    states: states,
    selectedState: states[12],
    models: models,
    selectedModel: models[0],
    params: paramsDict,
    selectedParam: paramsDict["60005"],
    dataPending: false,
    counterData: [],
    dataTableShown: false,
    isShowTrend: false,
    isShowHistogram: true,
    isShowBar: false,
    showAboutUsPopup: false,
    activeTab: "team",
    showHelpPopup: false,
    isShowCounter: false,
    isShowTrens_y: false,
    isIndividualTrend: false,
    tableHeaders: [],
    districtTableData: [],
    filteredDistrictTableData: [],
    districtDates: [],
    selectedDistrictDate: null,
    showDistrictTable: false
  },
  computed: {
    tableColumns() {
      const allCols = new Set();
      this.districtTableData.forEach(row => {
        Object.keys(row).forEach(k => {
          if (k.startsWith("Julian ")) {
            allCols.add(k);
          }
        });
      });
      return Array.from(allCols).sort();
    }
  },
  watch: {
    selectedDistrictDate(newDate) {
      this.filteredDistrictTableData = this.districtTableData.filter(
        row => row.date === newDate
      );

      // Update visible headers based on new date
      this.tableHeaders = Array.from(new Set(
        this.filteredDistrictTableData.flatMap(row =>
          Object.keys(row).filter(k => !['name', 'parent_name', 'date'].includes(k) && row[k] !== '-')
        )
      )).sort();
    }
  }
  ,

  methods: {
    async updateMapsandCharts() {
      this.isIndividualTrend = false;

      if (this.selectedCrop.id == "rice") {
        if (
          !this.selectedState.crops ||
          this.selectedState.crops.indexOf("rice") < 0
        ) {
          this.selectedState = states[12];
        }

        var rice_param_ids = [
          "115",
          "116",
          "117",
          "118",
          "119",
          "60003",
          "60004",
          "60005",
        ];

        if (
          !this.selectedParam.paramId ||
          rice_param_ids.indexOf(this.selectedParam.paramId + "") < 0
        ) {
          this.selectedParam = paramsDict["60005"];
        }
      } else if (this.selectedCrop.id == "soyabean") {
        if (
          !this.selectedState.crops ||
          this.selectedState.crops.indexOf("soyabean") < 0
        ) {
          this.selectedState = states[21];
        }

        var soybean_param_ids = [
          "225",
          "226",
          "227",
          "228",
          "229",
          "60023",
          "60024",
          "60025",
        ];
        if (
          !this.selectedParam.paramId ||
          soybean_param_ids.indexOf(this.selectedParam.paramId + "") < 0
        ) {
          this.selectedParam = paramsDict["60025"];
        }
      } else if (this.selectedCrop.id == "mustard") {
        if (
          !this.selectedState.crops ||
          this.selectedState.crops.indexOf("mustard") < 0
        ) {
          this.selectedState = states[21];
        }

        var mustard_param_ids = [
          "335",
          "336",
          "337",
          "338",
          "339",
          "60033",
          "60034",
          "60035",
        ];
        if (
          !this.selectedParam.paramId ||
          mustard_param_ids.indexOf(this.selectedParam.paramId + "") < 0
        ) {
          this.selectedParam = paramsDict["60035"];
        }
      } else if (this.selectedCrop.id == "wheat") {
        if (
          !this.selectedState.crops ||
          this.selectedState.crops.indexOf("wheat") < 0
        ) {
          this.selectedState = states[21];
        }

        var mustard_param_ids = [
          "445",
          "447",
          "448",
          "60043",
          "60044",
          "60045",
        ];
        if (
          !this.selectedParam.paramId ||
          mustard_param_ids.indexOf(this.selectedParam.paramId + "") < 0
        ) {
          this.selectedParam = paramsDict["60045"];
        }
      }

      var hist = [
        "60003",
        "60004",
        "60005",
        "60023",
        "60024",
        "60025",
        "60033",
        "60034",
        "60035",
        "60043",
        "60044",
        "60045",
      ];

      if (hist.includes(this.selectedParam.paramId)) {
        this.isShowHistogram = false;
        this.isShowTrend = true;
        this.isShowBar = true;
      } else {
        this.isShowHistogram = false;
        this.isShowTrend = true;
        this.isShowBar = false;
      }

      console.log("Called");
      let resetZoom = true;
      this.dataPending = true;

      await showParamOnMap(
        this.selectedState,
        this.selectedParam,
        this.selectedAggLevel,
        resetZoom
      );
      await showParameterChart(
        this.selectedState,
        this.selectedParam,
        this.selectedAggLevel
      );
    },

    toggleAboutUs() {
      // console.log("Hello Called Toggle");

      this.showAboutUsPopup = !this.showAboutUsPopup;
    },
    toggleHelp() {
      // console.log("Hello Called Toggle");

      this.showHelpPopup = !this.showHelpPopup;
    },

    methods: {
      fetchDistrictDataAsTable() {
        // You should replace this with your actual API/data logic
        this.districtTableData = this.clickedCounter?.filteredData || [];
      }
    },

    async fetchDistrictDataAsTable() {
      console.log("state is ", this.selectedState);

      const stateCode = this.selectedState.val;
      const cropId = this.selectedCrop?.id;
      let paramId = this.selectedParam?.paramId;

      // Override paramId based on crop ID
      if (cropId === 'rice') paramId = 119;
      else if (cropId === 'soyabean') paramId = 229;
      else if (cropId === 'mustard') paramId = 339;
      else if (cropId === 'wheat') paramId = 449;

      const url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/3/params/values?prefix=${stateCode}&params=${paramId}`;

      try {
        const res = await fetch(url);
        const data = await res.json();

        const formatted = [];
        const headerMap = new Map(); // key: Julian, value: actual date

        Object.entries(data).forEach(([districtId, districtData]) => {
          const name = districtData.name;
          const parent_name = districtData.parent_name;
          const timestamps = districtData.param_values?.[paramId];

          if (!timestamps) return;

          Object.entries(timestamps).forEach(([timestamp, tsData]) => {
            const dateStr = new Date(timestamp * 1000).toISOString().split('T')[0]; // YYYY-MM-DD
            const row = {
              name,
              parent_name,
              date: dateStr,
            };

            Object.entries(tsData.value).forEach(([julian, val]) => {
              if (julian !== "nodata") {
                const julianDate = getDateFromJulian(julian, dateStr);
                row[julianDate] = (val * 0.0625 * 100).toFixed(2); // hectares
                headerMap.set(julianDate, true);
              }
            });

            formatted.push(row);
          });
        });

        // Get only headers (dates) that have data for selected date
        const availableHeaders = Array.from(headerMap.keys()).sort();

        const validHeaders = availableHeaders.filter(header =>
          formatted.some(row => row[header] !== undefined && row[header] !== '-' && row.date === this.selectedDistrictDate)
        );

        this.tableHeaders = validHeaders;

        this.districtTableData = formatted;
        this.districtDates = [...new Set(formatted.map(row => row.date))].sort();
        this.selectedDistrictDate = this.districtDates[0];
        this.filteredDistrictTableData = formatted.filter(
          row => row.date === this.selectedDistrictDate
        );
        this.showDistrictTable = true;

      } catch (e) {
        console.error("Failed to fetch district table data:", e);
      }

      // Convert Julian day to full date using base date
      function getDateFromJulian(julian, baseDateStr) {
        const baseYear = new Date(baseDateStr).getFullYear();
        const julianDay = parseInt(julian, 10);

        const date = new Date(baseYear, 0); // Jan 1
        date.setDate(julianDay);
        return date.toISOString().split('T')[0];
      }
    },

    prevParamDate() {
      let si = 0;
      for (; si < this.selectedParam.avlDateOptions.length; si++) {
        var cur_date = this.selectedParam.avlDateOptions[si];
        if (this.selectedParam.isSeasonal) {
          if (
            cur_date.val == this.selectedParam.selectedDate.val &&
            cur_date.dtstr < this.selectedSeason.endDate
          ) {
            break;
          }
        } else {
          if (cur_date.val == this.selectedParam.selectedDate.val) {
            break;
          }
        }
      }

      if (si < this.selectedParam.avlDateOptions.length - 1) {
        si++;
        this.selectedParam.selectedDate = this.selectedParam.avlDateOptions[si];
        this.updateMapsandCharts();
      }
    },
    nextParamDate() {
      let si = 0;
      for (; si < this.selectedParam.avlDateOptions.length; si++) {
        var cur_date = this.selectedParam.avlDateOptions[si];

        if (this.selectedParam.isSeasonal) {
          if (
            cur_date.val == this.selectedParam.selectedDate.val &&
            cur_date.dtstr > this.selectedSeason.startDate
          ) {
            break;
          }
        } else {
          if (cur_date.val == this.selectedParam.selectedDate.val) {
            break;
          }
        }
      }

      if (si > 0) {
        si--;
        this.selectedParam.selectedDate = this.selectedParam.avlDateOptions[si];
        this.updateMapsandCharts();
      }
    },
    // changeSelectedParameter() {
    //   thisupdateMapsandCharts();
    // },

    // show dataTable as tableData in modal
    showDataTable(counter) {
      if (counter.y < 0) {
        for (
          var counterIndex = 0;
          counterIndex < this.counterData.length;
          counterIndex++
        ) {
          if (this.counterData[counterIndex].y > counter.y) {
            counter = this.counterData[counterIndex];
          }
        }
      }

      this.reverse = true;
      this.dataTableShown = true;
      this.clickedCounter = counter;
      this.clickedCounter.filteredData = JSON.parse(
        JSON.stringify(counter.tableData)
      );
      console.log("Filtered data", this.clickedCounter.filteredData);
      this.searchText = "";
      this.sortBy("state");
      console.log("Selected Param", this.selectedParam);
    },
    //searchTable function for searching table
    searchTable() {
      if (this.searchText == "") {
        this.clickedCounter.filteredData = this.clickedCounter.tableData;
        this.$forceUpdate();
        return;
      }

      this.clickedCounter.filteredData = this.clickedCounter.tableData.filter(
        function (row) {
          return Object.keys(row).some(function (key) {
            return (
              String(row[key])
                .toLowerCase()
                .indexOf(app.searchText.toLowerCase()) > -1
            );
          });
        }
      );
      // force update of ui
      this.$forceUpdate();
    },
    // sortBy function for sorting table
    sortBy(key) {
      this.sortKey = key;
      this.reverse = !this.reverse;
      this.clickedCounter.filteredData.sort(function (a, b) {
        if (app.reverse == true) {
          var atemp = a;
          a = b;
          b = atemp;
        }

        var akey = a[key];
        var bkey = b[key];

        if (key == "Reservoir") {
          akey = a["name"];
          bkey = b["name"];
        } else {
          akey = a[key];
          bkey = b[key];
        }

        if (key == "name") {
          return akey.localeCompare(bkey);
        } else if (key == "Reservoir") {
          return bkey.localeCompare(akey);
        } else if (key == "parent_name") {
          return (a["state"] + a["parent_name"]).localeCompare(
            b["state"] + b["parent_name"]
          );
        } else if (key == "state") {
          return (a["state"] + a["parent_name"] + a["name"]).localeCompare(
            b["state"] + b["parent_name"] + b["name"]
          );
        } else {
          return parseFloat(akey) - parseFloat(bkey);
        }
      });
      this.$forceUpdate();
    },
    // exportTableToPdf function for exporting table to pdf
    exportTableToPdf() {
      const watermarkImg = "assets/img/ISRO_logo.png"; // Path to your watermark image
      const doc = new jsPDF("p", "pt");

      const addWatermark = async () => {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        const img = new Image();
        img.src = watermarkImg;

        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;

          // Draw the image with reduced opacity
          context.globalAlpha = 0.4; // Set transparency (20%)
          context.drawImage(img, 0, 0);

          // Convert canvas to data URL
          const dataURL = canvas.toDataURL("image/png");

          const pageWidth = doc.internal.pageSize.getWidth();
          const pageHeight = doc.internal.pageSize.getHeight();

          const wmWidth = pageWidth * 0.5; // Adjust watermark size
          const wmHeight = (img.height / img.width) * wmWidth;

          const wmX = (pageWidth - wmWidth) / 2;
          const wmY = (pageHeight - wmHeight) / 2;

          const pageCount = doc.internal.getNumberOfPages();
          for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.addImage(
              dataURL,
              "PNG",
              wmX,
              wmY,
              wmWidth,
              wmHeight,
              undefined,
              "none"
            );
          }

          doc.save("table.pdf");
        };
      };

      doc.autoTable({
        html: "#tabledata",
        didDrawPage: () => {
          addWatermark();
        },
      });

      // const watermarkImg = "assets/img/ISRO_logo.png"
      // const doc = new jsPDF("p", "pt");
      // const addWatermark =() => {

      //   canvas.width=img
      //   const pageWidth = doc.internal.pageSize.getWidth();
      //   const pageHeight = doc.internal.pageSize.getHeight();
      //   const watermark = new Image();
      //   watermark.src=watermarkImg;

      //   watermark.onload = () =>{
      //     const wmWidth = pageWidth * 0.5;
      //     const wmHeight = (watermark.height / watermark.width) * wmWidth;

      //     const wmX = (pageWidth - wmWidth) / 2;
      //     const wmY = (pageHeight - wmHeight) /2;

      //     const pageCount = doc.internal.getNumberOfPages();

      //     for (let i =1; i<= pageCount; i++){
      //       doc.setPage(i);
      //       doc.addImage(watermark, "PNG", wmX, wmY, wmWidth, wmHeight, undefined, "none");
      //     }
      //     doc.save("tabele_watermark.pdf")

      //   };

      // };
      // doc.autoTable({
      //   html:'#tabledata',
      //   didDrawPage:()=>{
      //     addWatermark();
      //   },
      // });
      // // doc.autoTable({ html: "#tabledata" });
      // // doc.save("table.pdf");
    },

    // exportTableToExcel function for exporting table to excel
    exportTableToExcel() {
      var saveAs = (function () {
        var view = new Uint8Array(3);
        return function (blob, name) {
          var URL = window.URL || window.webkitURL;
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = name;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        };
      })();

      var table = document.getElementById("tabledata");
      var wb = XLSX.utils.table_to_book(table, { sheet: "Sheet JS" });
      var wbout = XLSX.write(wb, {
        bookType: "xlsx",
        bookSST: true,
        type: "binary",
      });
      function s2ab(s) {
        var buf = new ArrayBuffer(s.length);
        var view = new Uint8Array(buf);
        for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xff;
        return buf;
      }
      saveAs(
        new Blob([s2ab(wbout)], { type: "application/octet-stream" }),
        "table.xlsx"
      );
    },
  },
  async mounted() {
    initMap();
    await getAvlDates(this.selectedAggLevel);
    this.updateMapsandCharts();
  },
});
