import { Container } from 'react-bootstrap';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';


function TempatureOverTime({ data, i18n }) {

    const formatTemperature = (value) =>
        `${new Intl.NumberFormat(i18n.resolvedLanguage, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        }).format(Number(value))}°C`;

    console.log(data);


    return (
        <Container className=''>
            <LineChart
                style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                responsive
                data={data}
                margin={{
                    top: 5,
                    right: 0,
                    left: 0,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke=" #cccccc" />
                <XAxis dataKey="year" stroke="#666666" />
                <YAxis domain={["dataMin -1", "dataMax + 1"]} stroke=" #666666)"
                    tickFormatter={formatTemperature} />
                <Tooltip
                    cursor={{
                        stroke: 'var(--color-border-2)',
                    }}
                    contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: 'var(--color-border-2)',
                    }}
                    formatter={(value) => [
                        formatTemperature(value),
                        i18n.resolvedLanguage === "fr"
                            ? "Température"
                            : "Temperature"
                    ]} />
                <Line
                    type="monotone"
                    dataKey="temp"
                    stroke=" #8884d8"
                    dot={{
                        fill: 'var(--color-surface-base)',
                    }}
                    activeDot={{ r: 8, stroke: 'var(--color-surface-base)' }}
                />

            </LineChart>
        </Container>
    );
}

export default TempatureOverTime;

