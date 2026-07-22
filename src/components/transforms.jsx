
/**
 * 
 * @param {*} rows Row data
 * @param {*} year
 * @param {*} geo Provence Selected
 * @returns Returns the monthy tempature average for a year for a certan provence
 */
function barChartData(rows,year,geo) {
    year = Number(year);

    return rows
    .filter((r) => r.PROVINCE_CODE == geo && r.LOCAL_YEAR == year && r.MEAN_TEMPERATURE !=null)
    .map((r) => ({month: r.LOCAL_MONTH, temp: r.MEAN_TEMPERATURE}))
    .sort((a,b) => (a.month > b.month? 1: -1))
}

function combinedBarChart(row1, row2,t) {
  
    return row1.map((row, index) => ({
        month: t(`months.${row.month}`),
        percent: ((row2[index].temp  -row.temp)  / (row.temp + 273.15))*100
    }))
}

function lineGraphData(rows,startYear,endYear,geo, month) {

    startYear = Number(startYear);
    endYear = Number(endYear);
    month = Number(month);
    //correct years
    if(startYear >= endYear) {
        const temp = endYear;
         endYear = startYear;
         startYear = temp;
    }

    return rows
    .filter((r) => r.PROVINCE_CODE === geo && startYear <= r.LOCAL_YEAR && r.LOCAL_YEAR <= endYear && r.LOCAL_MONTH === month)
    .map((r) => ({year: r.LOCAL_YEAR, temp: r.MEAN_TEMPERATURE}))
    .sort((a,b) => (a.year > b.year? 1: -1))

}


export {barChartData,combinedBarChart,lineGraphData, };
