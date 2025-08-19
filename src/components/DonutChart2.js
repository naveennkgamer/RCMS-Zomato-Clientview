import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { dataset, valueFormatter } from '../components/Amount';

const chartSetting = {
    series: [{ dataKey: 'count', valueFormatter, color: '#3B2A68' }],
    height: 350,
};

export default function DonutChart2() {
    return (
        <div style={{ width: '100%' }}>
            <BarChart
                dataset={dataset}
                xAxis={[{ dataKey: 'month' }]}
                yAxis={[{}]}
                grid={{ horizontal: true, vertical: false }}
                sx={{
                    // X-axis tick labels
                    "& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel": {
                        fill: "#B1B1B1 !important",
                    },
                    // Left (Y-axis) tick labels
                    "& .MuiChartsAxis-left .MuiChartsAxis-tickLabel": {
                        fill: "#B1B1B1 !important",
                    },
                    // Bottom axis line
                    "& .MuiChartsAxis-bottom .MuiChartsAxis-line": {
                        stroke: "#B1B1B1 !important",
                    },
                    // Left axis line
                    "& .MuiChartsAxis-left .MuiChartsAxis-line": {
                        stroke: "#B1B1B1 !important",
                    },
                    // Bottom axis ticks
                    "& .MuiChartsAxis-bottom .MuiChartsAxis-tick": {
                        stroke: "#B1B1B1 !important",
                    },
                    // Left axis ticks
                    "& .MuiChartsAxis-left .MuiChartsAxis-tick": {
                        stroke: "#B1B1B1 !important",
                    },
                }}
                {...chartSetting}
            />
        </div>
    );
}
