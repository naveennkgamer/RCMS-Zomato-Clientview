import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../components/CustomTooltip '
const data = [
    { name: 'Transaction Completed', value: 2874 },
    { name: 'Transaction Pending', value: 1598 },


];

const COLORS = ['#25B395', '#E8BE18'];
const DonutChart = () => {


    return (
        <div style={{ position: 'relative', width: 300, height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}

                        paddingAngle={2}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                </PieChart>
            </ResponsiveContainer>


        </div>
    );
};

export default DonutChart;
