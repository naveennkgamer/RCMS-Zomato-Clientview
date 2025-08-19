import React, { useState, useEffect } from 'react';
import './StaffDashboard.css';
import StaffMenubar from '../components/StaffMenubar';
import StaffAddressbar from '../components/StaffAddressbar';
import ActiveEventtable from '../components/ActiveEventtable';


const StaffDashboard = () => {
    // const [isOpen, setIsOpen] = useState(false);
    // const [isDarkMode, setIsDarkMode] = useState(() => {
    //     return localStorage.getItem('isDarkMode') === 'true';
    // });
    const [isDarkMode, setIsDarkMode] = useState(() => {
        return localStorage.getItem('isDarkMode') === 'true';
    });


    useEffect(() => {
        document.body.classList.toggle('dark-mode', isDarkMode);
        localStorage.setItem('isDarkMode', isDarkMode);
    }, [isDarkMode]);

    const [tableData] = useState([
        {
            sr: 1,
            eventid: 'RAD658254',
            eventname: 'VR Mall Event',
            eventdate: '07 - 06 - 2025',
            eventaddress: 'Jawaharlal Nehru Salai, Thirumangalam, Anna Nagar, Chennai, Tamil Nadu 600040',

            action: 'Enter'

        },
        {
            sr: 2,
            eventid: 'RAD658254',
            eventname: 'KR Mall Event',
            eventdate: '07 - 06 - 2025',
            eventaddress: 'Whites Rd, Express Estate, Royapettah, Chennai, Tamil Nadu 600014',
            action:
                'Enter'
        },
        {
            sr: 3,
            eventid: 'RAD658254',
            eventname: 'NK Mall Event',
            eventdate: '07-06-2025 to 09-06-2025 ',
            eventaddress: 'Anna Rd, busbus Estate, vadapalani, Chennai, Tamil Nadu 620654',
            action: 'Enter'

        }
    ]);


    return (
        <div className="dashboard-container">
            <StaffMenubar isDarkMode={isDarkMode} />
            <div className="right-content">
                <StaffAddressbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
                <div className="ActiveEvent">
                    <p>Active Event Details</p>
                </div>
                <div className="activeeventtable">
                    <ActiveEventtable data={tableData} />
                </div>




            </div>
        </div>
    );
};

export default StaffDashboard;