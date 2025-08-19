import React from 'react';
import {
    Chart as ChartJS,
    BarElement,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';

ChartJS.register(
    BarElement,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
);

const CombinedChart = () => {
    const labels = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'June',
        'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    const barData = [3, 7.5, 4.5, 13.5, 7.5, 9.5, 6, 12.5, 4.5, 9.5, 13.5, 8];
    const lineData = [4.5, 6, 8, 5, 9.5, 12.5, 6, 9, 11.5, 5, 10, 8];

    const data = {
        labels,
        datasets: [
            {
                type: 'bar',
                label: 'Collection (L)',
                data: barData,
                backgroundColor: 'rgba(54, 99, 204, 0.8)',
                borderRadius: 4,
                barThickness: 30,
            },
            {
                type: 'line',
                label: 'Target (L)',
                data: lineData,
                borderColor: 'orange',
                borderWidth: 2,
                pointBackgroundColor: 'orange',
                pointBorderColor: '#fff',
                fill: false,
                tension: 0.3,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 14,
                ticks: {
                    callback: (value) => value + ' L',
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)',
                },
            },
            x: {
                ticks: {
                    font: {
                        size: 12,
                    },
                },
                grid: {
                    display: false,
                },
            },
        },
    };

    return (
        <div style={{ maxWidth: 1000, width: '100%', margin: '0 auto' }}>
            <Chart type="bar" data={data} options={options} />
        </div>
    );
};

export default CombinedChart;
