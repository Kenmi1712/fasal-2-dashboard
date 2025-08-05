function getYoYSeries(data, force_true) {
  console.log("param colors YOY:", data, force_true);
  var dti = 0;
  var yeardata = {};
  while (dti < data.length) {
    data[dti][0] = new Date(data[dti][0]);
    var madj = 0;

    if (data[dti][0].getMonth() < 5) {
      madj = -1;
    }
    if (yeardata[(data[dti][0].getYear() + 1900 + madj).toString()]) {
      // yeardata[(data[dti][0].getYear() + 1900 + madj).toString()].push([Date.UTC(1970 - madj, data[dti][0].getUTCMonth(), data[dti][0].getUTCDate()), data[dti][1]]);
      yeardata[(data[dti][0].getYear() + 1900 + madj).toString()].push([
        Date.UTC(1970 - madj, data[dti][0].getUTCMonth(), data[dti][0].getUTCDate()),
        data[dti][1],
      ]);
    } else {
      yeardata[(data[dti][0].getYear() + 1900 + madj).toString()] = [];

      yeardata[(data[dti][0].getYear() + 1900 + madj).toString()].push([
        Date.UTC(1970 - madj, data[dti][0].getUTCMonth(), data[dti][0].getUTCDate()),
        data[dti][1],
      ]);
    }

    dti++;
  }

  var series = [];

  var yearKeys = Object.keys(yeardata);
  for (var yki = 0; yki < yearKeys.length; yki++) {
    var lwidth = yearKeys.length - yki < 2 ? 6 : 2;
    var vsb = yearKeys.length - yki < 4 ? true : false;
    if (force_true) {
      console.log("Inside YEar Visible", force_true);
      vsb = true;
    }
    series.push({
      type: "spline",
      name: yearKeys[yki] + "-" + (parseInt(yearKeys[yki], 10) + 1),

      data: yeardata[yearKeys[yki]],
      tooltip: { xDateFormat: "%d, %b ," + (yearKeys[yki] + "-" + (parseInt(yearKeys[yki], 10) + 1)) },
      marker: { enabled: false },
      //  color:param[click_count%param.length],
      lineWidth: lwidth,
      visible: vsb,
    });
  }
  return series;
}





series = getYoYSeries(data);


if (YoY) {
    if (chartObj) {
      //chartObj.destroy();
    }

    chartObj = Highcharts.chart("chart-container", {
      chart: {
        zoomType: "x",
      },
      title: {
        text: charttitle,
        style: "font-size:12px;",
      },
      xAxis: {
        type: "datetime",
        labels: {
          format: "{value:%d-%b}",
        },
      },
      yAxis: {
        title: {
          text: "",
        },
        min: 0,
        max: maxVal,
        tickInterval: 0.2,
      },
      plotOptions: {
        area: {
          fillColor: {
            linearGradient: {
              x1: 0,
              y1: 0,
              x2: 0,
              y2: 1,
            },
            stops: [
              [0, Highcharts.getOptions().colors[0]],
              [1, Highcharts.Color(Highcharts.getOptions().colors[0]).setOpacity(0).get("rgba")],
            ],
          },
          marker: {
            radius: 0,
            enable: false,
          },
          lineWidth: 1,
          states: {
            hover: {
              lineWidth: 1,
            },
          },
          threshold: null,
        },
      },
      tooltip: {
        pointFormat: " {point.y:.2f}",
      },

      series: series,
      credits: {
        enabled: false,
      },
    });
  }


  export function showTrendForSeries(title, series) {
    trendChart = Highcharts.chart("trendChart", {
      chart: {
        type: "line",
      },
      title: {
        text: title,
        align: "left",
      },
      subtitle: {
        text: "Trend",
        align: "left",
      },
      xAxis: {
        type: "datetime",
        labels: {
          format: " {value:%d-%b-%Y}",
        }, 
        title: {
          text: "Date",
        },
      },
      yAxis: {
        title: {
          text: series.yAxisName,
        },
      },
      legend: {
        enabled: false,
      },
      plotOptions: {
        series: {
          borderWidth: 0,
          dataLabels: {
            enabled: false,
            format: "{point.y:,.2f}",
          },
        },
      },
      tooltip: {
        headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
        pointFormat:
          '<span style="color:red">{point.name}</span>: <b>{point.y:,.2f}</b><br/>',
      },
      series: [
        {
          name: series.name,
          colorByPoint: true,
          data: series.data,
        },
      ],
    });
  }