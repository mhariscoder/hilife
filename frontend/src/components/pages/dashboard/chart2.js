import {useEffect, useState} from 'react';
import './chart.css';
import CanvasJSReact from '@canvasjs/react-charts';
//var CanvasJSReact = require('@canvasjs/react-charts');
 
var CanvasJS = CanvasJSReact.CanvasJS;
var CanvasJSChart = CanvasJSReact.CanvasJSChart;

const Horizontalchart =() => {
  const options = {
    animationEnabled: true,
    // title:{
    //   text: "Sales"
    // },
    axisX: {
      valueFormatString: "MMM"
    },
    data: [{
      yValueFormatString: "$#,###",
      xValueFormatString: "MMMM",
      type: "spline",
      dataPoints: [
        { x: new Date(2017, 0), y: 100 },
        { x: new Date(2017, 1), y: 110 },
        { x: new Date(2017, 2), y: 150 },
        { x: new Date(2017, 3), y: 200 },
        { x: new Date(2017, 4), y: 250 },
        { x: new Date(2017, 5), y: 280 },
        { x: new Date(2017, 6), y: 290 },
        { x: new Date(2017, 7), y: 330 },
        { x: new Date(2017, 8), y: 370 },
        { x: new Date(2017, 9), y: 410 },
        { x: new Date(2017, 10), y: 400 },
        { x: new Date(2017, 11), y: 450 }
      ]
    }]
  }
   
    return(
        
      <CanvasJSChart options = {options}
      /* onRef={ref => this.chart = ref} */
    />
         )
}
export default Horizontalchart;