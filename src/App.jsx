import { useEffect, useState, useTransition } from 'react'
import { Container, Navbar, NavbarBrand, Stack, Form, Button } from 'react-bootstrap'
import { useTranslation } from 'react-i18next';
import { useCSVReader } from 'react-papaparse';
import useCsvData from './components/csvreader';
import CompareTempChart from './Charts/BarChart';
import TempatureOverTime from './Charts/LineChart';

import { barChartData, combinedBarChart, lineGraphData } from './components/transforms';
import i18n from './i18n';
import { LineChart } from 'recharts';


function App() {
    const { t, t18n } = useTranslation();


    return (
        <div className='bg-primary-subtle'>
            <TopBar t={t} i18n={i18n} />
            <MainScreen t={t} i18n={i18n} />
        </div>
    )

}

export default App


function MainScreen({ t, i18n }) {

    const [region, setRegion] = useState("ON");
    const [startYear, setStartYear] = useState("2020");
    const [endYear, setEndYear] = useState("2025");
    const [month, setMonth] = useState("1")
    const {
        rows: weatherData,
        loading,
        error
    } = useCsvData("Data/WeatherData.csv")
   //Swap years to be in right order
    useEffect(() =>{
        if(Number(startYear) > Number(endYear)) {
            var temp = endYear;
            setEndYear(startYear);
            setStartYear(endYear);
        }
    }, [startYear,endYear])



    return (
        <Container>

            <Container className="">

                <GraphSettings />

                <Container className='d-flex m-3 gap-3 '>
                    <BarChart />
                    <LineChart />

                </Container>
            </Container>

        </Container>

    )

    function BarChart() {

        const startYearData = barChartData(weatherData, startYear, region);
        const endYearData = barChartData(weatherData, endYear, region);

        const chartData = combinedBarChart(startYearData, endYearData, t);


        return (
            <Container className='shadow bg-secondary-subtle'>
                <h3 className='text-center mb-3'> {t("barChartTitle", {
                    region: t(`provinces.${region}`),
                    year1: startYear,
                    year2: endYear
                })}</h3>
                <CompareTempChart data={chartData} i18n={i18n} />
            </Container>
        )
    }
    function LineChart() {
        const lineData = lineGraphData(weatherData, startYear, endYear, region, month);

        return (

            <Container className="shadow bg-secondary-subtle">
                <h3 className='text-center mb-3'>
                    {t("lineChartTitle", {
                        region: t(`provinces.${region}`),
                        year1: startYear,
                        year2: endYear,
                        month: t(`months.${month}`)
                    })}
                </h3>


                <TempatureOverTime data={lineData} i18n={i18n} />


                <Stack gap={2} className="align-items-center mb-3">
                    <Form.Label className="mb-0 fs-5">
                        {t("chooseMonth")}
                    </Form.Label>

                    <Form.Select
                        value={month}
                        onChange={(event) => setMonth(event.target.value)}
                        className="w-auto rounded-0 bg-secondary border-0 text-center"
                    >
                        {Array.from({ length: 12 }, (_, index) => index + 1).map(
                            (monthNumber) => (
                                <option key={monthNumber} value={monthNumber}>
                                    {t(`months.${monthNumber}`)}
                                </option>
                            )
                        )}
                    </Form.Select>
                </Stack>
            </Container>

        )

    }




    function GraphSettings() {

        const rangeStart = 2004;
        const rangeEnd = 2025;

        const years = Array.from(
            { length: rangeEnd - rangeStart + 1 },
            (_, index) => String(rangeStart + index)
        );

        return (
            <div className="d-flex flex-column align-items-center py-4 my-3 shadow bg-secondary-subtle w-25 mx-auto">
                
                    {/* Region */}
                    <Stack gap={2} className="align-items-center mb-4">
                        <Form.Label className="mb-0 fs-5">
                            {t("chooseRegion")}
                        </Form.Label>

                        <Form.Select
                            value={region}
                            onChange={(event) => setRegion(event.target.value)}
                            className="w-auto rounded-0 bg-secondary border-0 text-center"
                            style={{ minWidth: "28ch" }}
                        >
                            <option value="AB">{t("provinces.AB")}</option>
                            <option value="BC">{t("provinces.BC")}</option>
                            <option value="NB">{t("provinces.NB")}</option>
                            <option value="NU">{t("provinces.NU")}</option>
                            <option value="ON">{t("provinces.ON")}</option>
                            <option value="QC">{t("provinces.QC")}</option>
                            <option value="SK">{t("provinces.SK")}</option>
                        </Form.Select>
                    </Stack>

                    {/* Years */}
                    <Stack gap={2} className="align-items-center">
                        <Form.Label className="mb-0 fs-5">
                            {t("chooseYear")}
                        </Form.Label>

                        <Stack direction="horizontal" gap={2} className="justify-content-center align-items-center">
                            <Form.Select
                                value={startYear}
                                onChange={(event) => setStartYear(event.target.value)}
                                className="w-auto rounded-0 bg-secondary border-0">
                                {years.map((year) => (
                                    <option key={year} value={year}>
                                        {year}
                                    </option>
                                ))}
                            </Form.Select>

                            <span className="fs-4 text-secondary">-</span>

                            <Form.Select
                                value={endYear}
                                onChange={(event) =>{ setEndYear(event.target.value)}}
                                className="w-auto rounded-0 bg-secondary border-0">
                                {years.map((year) => (
                                    <option key={year} value={year}>
                                        {year}
                                    </option>
                                ))}
                            </Form.Select>
                        </Stack>
                    </Stack>
            </div>
        );
    }

 
}





function TopBar({ t, i18n }) {


    return (
        <Navbar className='bg-primary p-3 shadow rounded-bottom'>
            <Container fluid className="position-relative d-flex align-items-center">
                <NavbarBrand
                    className="position-absolute start-50 translate-middle-x text-center fs-3 text-white">
                    {t("appTitle")}
                </NavbarBrand>

                {/* Right container */}
                <Container className="d-flex justify-content-end w-100">
                    <LanguageSelection />
                </Container>
            </Container>
        </Navbar>
    )
    function LanguageSelection() {

        return (<Container className='d-flex justify-content-end'>
            <Button className="text-decoration-underline" onClick={
                () => {
                    if (i18n.resolvedLanguage === "en")
                        i18n.changeLanguage("fr");
                    else i18n.changeLanguage("en");
                }
            }>
                {t("changeLang")}
            </Button>
        </Container>
        )
    }
}
