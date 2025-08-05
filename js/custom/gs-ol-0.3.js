// This file contains the code to build a vector tile layer from GeoEntity Services API

// interpolates a color between two color stops
function interpolateColor(value, colorStops) {
  // Find the two color stops that the value falls between
  let i = 1;
  while (colorStops[i].val < value && i < colorStops.length - 1) {
    i++;
  }

  // Calculate the percentage between the two color stops
  const start = colorStops[i - 1];
  const end = colorStops[i];
  const range = end.val - start.val;

  const percentage = (value - start.val) / range;

  // Interpolate the color between the two color stops
  const startColor = hexToRgb(start.color);
  const endColor = hexToRgb(end.color);
  const r = Math.round(startColor.r + (endColor.r - startColor.r) * percentage);
  const g = Math.round(startColor.g + (endColor.g - startColor.g) * percentage);
  const b = Math.round(startColor.b + (endColor.b - startColor.b) * percentage);

  return `rgb(${r}, ${g}, ${b})`;
}

// Helper function to convert hex colors to RGB
function hexToRgb(hex) {
  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);
  return { r, g, b };
}

// Helper function to get a property value from a nested object
function getPropertyValue(obj, path) {
  // If path is empty string, return the object itself
  if (path === "") {
    return obj;
  }

  // Split path by dots to get property names chain
  const props = path.split(".");

  // Traverse the object to get the property value
  let retval = obj;

  for (const prop of props) {
    retval = retval[prop];
  }

  return retval;
}

// Helper function to convert GeoEntity Services API response to OpenLayers features
function convertResponseToFeatures(
  response,
  param_id,
  timestamp,
  property_path,
  geom_only,all_entities
) {
  const features = [];
  //  console.log('Response is :-',response);
  if (geom_only) {
    var new_response = {};
    response = response.data;

    for (var i = 0; i < response.length; i++) {
      new_response[response[i].geoentity_id] = {
        geom: response[i].geom,
        name: response[i].name,
      };
    }
  }
  // console.log("New response is", new_response);
  for (const key in response) {
    if (Object.hasOwnProperty.call(response, key)) {
      const geoentitydata = response[key];
      // console.log("Geoentity data", geoentitydata, key);
      if (!geoentitydata.geom) {
        continue;
      }

      const coordinates = geoentitydata.geom.coordinates;
      // console.log("Coordinates are", coordinates);
      let geometry;

      if (geoentitydata.geom.type === "Polygon") {
        geometry = new ol.geom.Polygon(coordinates);
      } else if (geoentitydata.geom.type === "MultiPolygon") {
        geometry = new ol.geom.MultiPolygon(coordinates);
      } else if (geoentitydata.geom.type === "Point") {
        geometry = new ol.geom.Point(coordinates);
      }

      const feature = new ol.Feature({
        geometry: geometry,
      });
      // console.log("geometry is", geometry);
      var parent_name = geoentitydata["parent_name"]
        ? geoentitydata["parent_name"]
        : "";
      var param_values = geoentitydata["param_values"];

      feature.set("name", geoentitydata.name);
      feature.set("geoentity_id", key);

      if (!geom_only && Object.keys(param_values).length) {
        feature.set(
          "mapvalue",
          getPropertyValue(param_values[param_id][timestamp], property_path)
        );
        feature.set("param_value", param_values[param_id][timestamp]);

        feature.set("parent_name", parent_name);
      }

      if (geoentitydata["auxdata"]) {
        feature.set("auxdata", geoentitydata["auxdata"]);
      }
      // console.log("Features", feature);

      features.push(feature);
    }
  }

  return features;
}

function yyyymmddToTimestamp(dateString) {
  const year = dateString.substring(0, 4);
  const month = dateString.substring(4, 6);
  const day = dateString.substring(6, 8);
  const date = new Date(`${year}-${month}-${day}T00:00:00+05:30`);
  const timestamp = date.getTime();
  return Math.floor(timestamp / 1000) + "";
}

// buildGSSource function returns a vector tile source with given parameters
export function buildGSSource(options) {
  // read source_id, param_id, prefix, timestamp, property_path from options
  const source_id = options.source_id;
  const param_id = options.param_id;
  const prefix = options.prefix;
  var timestamp = options.timestamp;
  const yyyymmdd_date = options.yyyymmdd_date;
  const args = options.args;
  const otf = options.otf;
  const aux = options.aux;
  const geom_only = options.geom_only;
  const parents = options.parents;
  const property_path = options.property_path;
  const override_tile_size = options.override_tile_size;
  const geoentity_aux_filter = options.geoentity_aux_filter;
  const all_entities = options.all_entities;

  if (yyyymmdd_date && !timestamp && !geom_only) {
    timestamp = yyyymmddToTimestamp(yyyymmdd_date);
  }

  var tile_size = 256;

  if (override_tile_size) {
    tile_size = override_tile_size;
  }

  const tileGrid = ol.tilegrid.createXYZ({
    extent: [-180, -90, 180, 90],
    tileSize: tile_size,
    maxResolution: 180 / tile_size,
    maxZoom: 13,
  });

  function parameterUrlFunction(tileCoord, pixelRatio, projection) {
    // get 4326 extent of tile
    const extent = this.getTileGrid().getTileCoordExtent(tileCoord);
    const extent4326 = ol.proj.transformExtent(extent, projection, "EPSG:4326");
    let url = "";

    if (geoentity_aux_filter) {
      url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/params/values?prefix=${prefix}&params=${param_id}&from_time=${parseInt(
        timestamp
      )}&to_time=${parseInt(
        timestamp
      )}&geo_aux=1&geoentity_aux_filter=${geoentity_aux_filter}&bbox=${extent4326.join(
        ","
      )}`;
      // console.log("URL in geoentity_aux_filter", url);
      // url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/otf-params/${param_id}/values?prefix=${prefix}&args=${args}&bbox=${extent4326.join(
      //   ","
      // )}`;
    } else if (geom_only) {
      url =
        `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/geoentities?prefix=${prefix}&bbox=${extent4326.join(
          ","
        )}&` + (parents ? "parents=true" : "");
    } else if (otf) {
      url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/otf-params/${param_id}/values?prefix=${prefix}&args=${args}&bbox=${extent4326.join(
        ","
      )}`;
    } else if (aux && all_entities) {
      time_filter_query_params = `&from_time=${parseInt(
        timestamp
      )}&to_time=${parseInt(timestamp)}`;
      url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/params/values?params=${param_id}${time_filter_query_params}&prefix=${prefix}&geo_aux=1&all_entities=1&bbox=${extent4326.join(
        ","
      )}`;
      // console.log("Url is geommmm", url);
    }else if (aux ) {
      time_filter_query_params = `&from_time=${parseInt(
        timestamp
      )}&to_time=${parseInt(timestamp)}`;
      url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/params/values?params=${param_id}${time_filter_query_params}&prefix=${prefix}&geo_aux=1&bbox=${extent4326.join(
        ","
      )}`;
      // console.log("Url is geommmm", url);
    }  else {
      var time_filter_query_params = "";
      // time_filter_query_params = `&from_time=${parseInt(timestamp) - 60 * 60 * 24}&to_time=${parseInt(timestamp) + 60 * 60 * 24}`
      time_filter_query_params = `&from_time=${parseInt(
        timestamp
      )}&to_time=${parseInt(timestamp)}`;

      url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/params/values?params=${param_id}${time_filter_query_params}&prefix=${prefix}&bbox=${extent4326.join(
        ","
      )}`;

      // url = `https://vedas.sac.gov.in/geoentity-services/api/geoentity-sources/${source_id}/params/values?params=${param_id}${time_filter_query_params}&prefix=${prefix}`;
    }
// console.log('URL is',url);
    return url;
  }

  return new ol.source.VectorTile({
    projection: "EPSG:4326",
    tileGrid: tileGrid,
    tileLoadFunction: function (tile, url) {
      tile.setLoader(function (extent, resolution, projection) {
        fetch(url)
          .then((response) => response.json())
          .then((data) => {
            var features = convertResponseToFeatures(
              data,
              param_id,
              timestamp,
              property_path,
              geom_only,all_entities
            );
            tile.setFeatures(features);
          });
      });
    },
    tileUrlFunction: parameterUrlFunction,
  });
}

// Returns a style function for a vector tile layer with given color ramp
function getColorRampStyleFunction(colorRamp, highlight_prefix) {
  return function (feature) {
    const value = feature.get("mapvalue");
    // console.log('Ol:-value',value);
    let color = "#EEE";

    if (value !== null) {
      color = interpolateColor(value, colorRamp);
    }

    var opacity = 1.0;

    // console.log("Checking highlight",feature.get('geoentity_id'),highlight_prefix);

    if (
      highlight_prefix &&
      feature.get("geoentity_id") &&
      !feature.get("geoentity_id").startsWith(highlight_prefix)
    ) {
      // console.log("Feature id", feature);
      opacity = 0.4;
      color = ol.color.asArray(color);
      color = color.slice();
      color[3] = opacity;
    }

    return new ol.style.Style({
      stroke: new ol.style.Stroke({
        color: "transparent",
        width: 0,
      }),
      fill: new ol.style.Fill({
        color: color,
        opacity: opacity,
      }),
    });
  };
}

// Returns a style function for a vector tile layer with given color ramp
function getColorMapStyleFunction(colorMap) {
  return function (feature) {
    const value = feature.get("mapvalue");
    let color = colorMap[value];
    if (value == null) {
      color = "#EEE";
    }

    return new ol.style.Style({
      stroke: new ol.style.Stroke({
        color: "transparent",
        width: 0,
      }),
      fill: new ol.style.Fill({
        color: color,
      }),
    });
  };
}

// Returns a vector tile layer with given color ramp and source parameters
export function buildGSLayer(options) {
  // console.log("Options are", options);
  const mySource = buildGSSource(options);
  // console.log("My source ", mySource);
  var returned_layer = new ol.layer.VectorTile({
    source: mySource,
    style: options.color_map
      ? getColorMapStyleFunction(options.color_map)
      : options.styleFunction
      ? options.styleFunction
      : getColorRampStyleFunction(options.color_ramp, options.highlight_prefix),
  });

  if (options.zIndex) {
    returned_layer.setZIndex(options.zIndex);
  }
  return returned_layer;
}

//Returns a vector tile layer with names
export function buildGsLabelLayer(options) {
  const mySource = buildGSSource(options);

  const clusterSource = new ol.layer.Vector({
    source: mySource,
    distance: 100,
    minDistance: 90,
  });
  const clusters = new ol.layer.Vector({
    source: clusterSource,
    style: new ol.style.Style({
      text: new ol.style.Text({
        text: "Test",
      }),
    }),
  });
}
