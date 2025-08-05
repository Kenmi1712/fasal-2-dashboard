// import {getParameterValuesAsync} from "./app"

export let map = '';
export function initMap() {
  map = new ol.Map({
    target: "map",

    layers: [refLayers.state_layer, refLayers.district_layer],
    view: new ol.View({
      projection: "EPSG:4326",
      // center: [78.9629, 22.5937],
      center: [76.9900, 28.4100],
      zoom: 12,
      padding: [0, window.innerWidth < 1024 ? 0 : 700, 0, 0],
    }),
  });

  map.addControl(new ol.control.ScaleLine());

  async function getAddress(lon, lat) {
    let response = await fetch(
      "https://apis.mapmyindia.com/advancedmaps/v1/nwsgvbqbbw5ejwj112vvisgoggiq4ov3/rev_geocode?lat=" +
      lat +
      "&lng=" +
      lon
    );
    let result = await response.json();
    result = result["results"];
    result = result[0];
    let locInfo = result["formatted_address"];
    if (locInfo.startsWith("Unnamed Road")) {
      locInfo = locInfo.substring(14, 200);
      console.log("LOCATION OF UNANAMED ROAD", locInfo);
    }
    let address =
      " for Lat:" +
      lat.toFixed(5) +
      ", Long: " +
      lon.toFixed(5) +
      "<br> Location: " +
      locInfo;
    console.log("Address is", address);
    return address;
  }

  async function newServerData(data, param_id) {
    for (var [key, val] of Object.entries(data)) {

      let paramVal = val.param_values[param_id];

      for (var [time, meanValue] of Object.entries(paramVal)) {

        let valueToMinus = 1735065000;
        let valueAfterMinus = time - valueToMinus;
        let valueAfterModulo = valueAfterMinus % 7;

        if (
          (param_id == "76" ||
            param_id == "77" ||
            param_id.includes("50054") ||
            param_id.includes("50059")) &&
          valueAfterModulo == 0
        ) {
          delete paramVal[time];
        }
      }
    }
    return data;
  }

  map.on("click", async function (evt){
    console.log("Evt is", evt, evt.coordinate[0], evt.coordinate[1]);
    let lon = evt.coordinate[0];
    let lat = evt.coordinate[1];
    let feature_array = [];
    var feature = "";
    if (app.selectedParam.is_chart_multipoint) {
      map.forEachFeatureAtPixel(evt.pixel, function (feature) {
        feature_array.push(feature);
      });
    } else {
      feature = map.forEachFeatureAtPixel(evt.pixel, function (feature) {
        return feature;
      });
    }
    // let trend_data = await getParameterValuesAsync(state, param, {
    //   lbl: "State",
    //   val: "State",
    //   id: 2,
    // }); 
    // let trend_series = getYoYSeries(trend_data)
    // showTrendForSeries(param.displayName, trend_series);
    

  });
}