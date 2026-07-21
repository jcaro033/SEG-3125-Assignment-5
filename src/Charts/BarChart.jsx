import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
// #region Sample data


// #endregion
function CompareTempChart({ data, i18n }) {

    const formatPercent = (value) =>
        new Intl.NumberFormat(i18n.resolvedLanguage, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        }).format(value) + " %";

    return (
        <BarChart
            style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
            responsive
            data={data}
            margin={{
                top: 5,
                right: 0,
                left: 0,
                bottom: 5,
            }}
            layout="vertical"
        >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
                type="number"
                tickFormatter={(value) => formatPercent(value)}
            />

            <YAxis
                type="category"
                dataKey="month"
                interval={0}
                width={90} />
            <Tooltip formatter={(value) => [formatPercent(value),
                i18n.resolvedLanguage === "fr"
                            ? "Pour cent"
                            : "Percent"
            ]} />
            <Bar dataKey="percent" fill="#8884d8" activeBar={{ fill: 'pink', stroke: 'blue' }} />
        </BarChart>
    );
};

export default CompareTempChart;