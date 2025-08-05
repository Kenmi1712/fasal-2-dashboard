// show bar chart for series dont show label on each point

let rightChart = null;
let leftchart = null;
let trendChart = null;
let barChart = null;


export function showBarChart(title, series,state) {
  barChart = Highcharts.chart('barChart', {
    chart: {
      type: 'column',
    },
    title: {
      text: title,
    },
    subtitle: {
      text: "*1000",
      align: "left",
    },
    xAxis: {
      categories: series.map(i => i.name),
      title: {
        text: state? "State": "District",
        style: {
          fontWeight: 'bold'
        }
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Mean (kg/ha)', // Adding *1000 to the title
        style: {
          fontWeight: 'bold'
        }
      },
      subtitle: {
        text: "*1000",
        align: "left",
      },
      labels: {
        formatter: function () {
          return this.value / 1000; // Divide by 1000 to remove the "k" suffix
        },
        overflow: 'justify',
      },
    },
    tooltip: {
      formatter: function () {
        return '<b>Mean: </b>' + this.point.y; // Custom tooltip showing "Mean"
      },
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: true,
        },
      },
    },
    series: [
      {
        // colorByPoint:true,
        showInLegend: false,
        data: series.map(i => ({
          y: i.y, // Divide the data by 1000
          color: i.color
        })),
      },
    ],
  });
}


export function showTrendForSeries(title, series) {
  trendChart = Highcharts.chart('trendChart', {
    chart: {
      type: 'spline'
    },
    title: {
      text: title,
      // align: "left",
    },
    subtitle: {
      // text: "Trend",
      align: "left",
    },
    xAxis: {
      type: 'datetime', // Use datetime to auto-scale dates
      labels: {
        formatter: function () {
          let date = new Date(this.value);
          return date.getDate().toString().padStart(2, '0') + '-' + date.toLocaleString('default', { month: 'short' })//(date.getMonth() + 1).toString().padStart(2, '0'); // dd-mm format
        }
      },
      title: {
        text: 'Date (dd-mm)',
        style: {
          fontWeight: 'bold'
        }
      }
    },
    yAxis: {
      title: {
        text: 'Mean',
        style: {
          fontWeight: 'bold'
        }
      }
    },
    tooltip: {
      shared: true, // Allows showing multiple series' values together
      xDateFormat: '%d-%b', // Format x-axis tooltip
    },
    series: series, // Pass your processed data here
  });
}
export function showBarChartForSeries(title, subtitle, series) {
  rightChart = Highcharts.chart("rightchart", {
    chart: {
      type: "column",
    },
    title: {
      text: title,
      // align: "left",
    },
    // subtitle: {
    //   text: subtitle,
    //   align: "left",
    // },
    xAxis: {
      type: "category",
    },
    yAxis: {
      title: {
        text: "Number of Districts",
        style: {
          fontWeight: 'bold'
        }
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
          //format: '{point.y}'
        },
      },
    },

    tooltip: {
      headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
      pointFormat:
        '<span style="color:{point.color}">{point.name}</span>: <b>{point.y}</b> of total<br/>',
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


// show pie chart for series
// export function showPieChartForSeries(title, subtitle, series) {
//   leftchart = Highcharts.chart("leftchart", {
//     chart: {
//       plotBackgroundColor: null,
//       plotBorderWidth: null,
//       type: "pie",
//     },
//     title: {
//       text: title,
//       align: "left",
//     },
//     subtitle: {
//       text: subtitle,
//       align: "left",
//     },
//     tooltip: {
//       pointFormat:
//         "{series.name} {point.tooltip}: <b>{point.percentage:.1f}%</b>",
//     },
//     accessibility: {
//       point: {
//         valueSuffix: "%",
//       },
//     },
//     legend: {
//       enabled: false,
//       labelFormatter: function () {
//         return this.name + " " + this.tooltip + ": " + this.y;
//       },
//     },
//     plotOptions: {
//       pie: {
//         allowPointSelect: true,
//         cursor: "pointer",
//         dataLabels: {
//           enabled: !app.isDesktop,
//           formatter: function () {
//             return (
//               this.point.name + " [" + this.point.percentage.toFixed(1) + "%]"
//             );
//           },
//         },

//         showInLegend: true,
//         innerSize: 50,
//         depth: 70,
//       },
//     },
//     series: [series],
//   });
// }
