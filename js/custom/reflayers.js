var prjString = "EPSG:4326";

//Dictionary that contains all layers used in application.
var refLayers = {
  
  
  state_layer: new ol.layer.Image({
    source: new ol.source.ImageWMS({
      url: "https://vedas.sac.gov.in/drought_monitoring_wms/wms?",
      params: { LAYERS: "cite:india_state", VERSION: "1.1.1" },
      serverType: "geoserver",
    }),
    visible: true,
    zIndex: 5,
  }),

  

  state_layer_mask: new ol.layer.Image({
    source: new ol.source.ImageWMS({
      url: "https://vedas.sac.gov.in/drought_monitoring_wms/wms?",
      params: {
        LAYERS: "cite:india_state",
        VERSION: "1.1.1",
        STYLES: "cite:india_state_db_mask",
        CQL_FILTER: "STNAME ilike 'XXXXXXXX%'",
      },
      serverType: "geoserver",
    }),
    visible: true,
    opacity: 1,
    zIndex: 6,
  }),

  state_layer_labels: new ol.layer.Image({
    source: new ol.source.ImageWMS({
      url: "https://vedas.sac.gov.in/drought_monitoring_wms/wms?",
      params: {
        LAYERS: "cite:india_state",
        VERSION: "1.1.1",
        STYLES: "cite:india_state_db_labelsonly",
        CQL_FILTER: "not STNAME ilike 'XXXXXXXX%'",
      },
      serverType: "geoserver",
    }),
    visible: true,
    opacity: 1,
    zIndex: 7,
  }),

  background_image2: new ol.layer.Tile({
    source: new ol.source.OSM(),
  }),
  background_image: new ol.layer.Tile({
    source: new ol.source.TileWMS({
      url: "https://ahocevar.com/geoserver/wms",
      params: { LAYERS: "ne:NE1_HR_LC_SR_W_DR" },
      serverType: "geoserver",
      crossOrigin: "anonymous",
    }),
  }),
  district_taluka_layer: new ol.layer.Image({
    source: new ol.source.ImageWMS({
      projection: prjString,
      url: "https://vedas.sac.gov.in/drought_monitoring_wms/wms?",
      params: {
        LAYERS: "cite:district_layer",
        VERSION: "1.1.1",
        STYLES: "cite:dist_taluka_db",
      },
      serverType: "geoserver",
      crossOrigin: null,
    }),
    visible: true,
    opacity: 1,
    minZoom: 6,
    zIndex: 3,
  }),
  district_layer: new ol.layer.Image({
    source: new ol.source.ImageWMS({
      projection: prjString,
      url: "https://vedas.sac.gov.in/drought_monitoring_wms/wms?",
      params: {
        LAYERS: "cite:district_layer",
        VERSION: "1.1.1",
        STYLES: "cite:dist_db",
      },
      serverType: "geoserver",
      crossOrigin: null,
    }),
    visible: true,
    opacity: 1,
    minZoom: 6,
    zIndex: 3,
  }),

};

refLayers.state_layer.setZIndex(5);
refLayers.district_layer.setZIndex(3);
