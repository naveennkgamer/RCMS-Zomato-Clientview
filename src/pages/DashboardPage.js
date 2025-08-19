import React, { useState, useEffect } from 'react';
import Menubar from '../components/Menubar';
import './DashboardPage.css';
import DonutChart from '../components/DonutChart '

import ArrowIcon from '../assets/images/chevron-down.png';

import DonutChart2 from '../components/DonutChart2';
import LineChart from '../components/LineChart ';

import Addressbar from '../components/Addressbar';
import bluebox from '../assets/images/bluebox.png';
import actualamount from '../assets/images/actualamount.png';

// const DashboardPage = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isDarkMode, setIsDarkMode] = useState(false);
const DashboardPage = () => {

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('isDarkMode') === 'true';
  });

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('isDarkMode', isDarkMode);
  }, [isDarkMode]);


  //  month list
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('June');

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const toggleDropdown = () => setShowMonthDropdown(!showMonthDropdown);
  const handleMonthSelect = (month) => {
    setSelectedMonth(month);
    setShowMonthDropdown(false);
  };
  // year list
  const [selectedYear, setSelectedYear] = useState(2025);
  const [showYearDropdown, setShowYearDropdown] = useState(false);

  const years = [2023, 2024, 2025];

  const toggleYearDropdown = () => setShowYearDropdown(!showYearDropdown);
  const handleYearSelect = (year) => {
    setSelectedYear(year);
    setShowYearDropdown(false);
  };



  return (
    <div className="dashboard-container">
      <Menubar isDarkMode={isDarkMode} />

      <div className="right-content">
        <Addressbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

        <div className="dashboardchart">
          <div className="service">
            <div className="servicetitle">
              <h1>Dashboard </h1>
            </div>

            <div className="servicecontent">
              <p>Transaction Details</p>
              <div className="month-dropdown-wrapper">
                <span className="servicecontent_date" onClick={toggleDropdown}>
                  Month : {selectedMonth}
                  <span className="arrowicon">
                    <img src={ArrowIcon} alt="ArrowIcon" />
                  </span>
                </span>

                {showMonthDropdown && (
                  <ul className="month-dropdown-list">
                    {months.map((month) => (
                      <li
                        key={month}
                        onClick={() => handleMonthSelect(month)}
                        className={month === selectedMonth ? 'selected' : ''}
                      >
                        {month}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="chartbox">
              <div className="chartbox_content">
                <div className="legend-item">
                  <span className="dot" style={{ backgroundColor: '#D2D2D2' }}></span>
                  <div className="legend-text">
                    <p>Total No Transaction</p>
                    <span>4472</span>
                  </div>
                </div>
                <div className="legend-item">
                  <span className="dot" style={{ backgroundColor: '#2EC4B6' }}></span>
                  <div className="legend-text">
                    <p>Transaction Completed</p>
                    <span>2874</span>
                  </div>
                </div>
                <div className="legend-item">
                  <span className="dot" style={{ backgroundColor: '#F4C542' }}></span>
                  <div className="legend-text">
                    <p>Transaction Pending</p>
                    <span>1598</span>
                  </div>
                </div>


              </div>
              <div className="chartbox_piechart">

                <DonutChart />

              </div>
            </div>
          </div>
          <div className="pointssts">
            <div className="pointscontent">
              <p>Yearly Transaction Count</p>
              <div className="year-dropdown-wrapper">
                <span className="pointscontent_date" onClick={toggleYearDropdown}>
                  Year : {selectedYear}
                  <span className="arrowicon">
                    <img src={ArrowIcon} alt="ArrowIcon" />
                  </span>
                </span>

                {showYearDropdown && (
                  <ul className="year-dropdown-list">
                    {years.map((year) => (
                      <li
                        key={year}
                        onClick={() => handleYearSelect(year)}
                        className={year === selectedYear ? 'selected' : ''}
                      >
                        {year}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

            </div>



            <div className="chartbox_piechart2" style={{ padding: '0px' }}>

              <DonutChart2 />


            </div>

          </div>

        </div>

        <div className="wavechart">
          <div className="wavecontent">
            <p> Yearly Amount Collected</p>
            <div className="amount" style={{ display: 'flex', gap: "30px", paddingLeft: "35px" }}>
              <div className="AmounttobeCollected" style={{
                display: "flex",
                alignItems: "center",
                gap: "15px"
              }}>
                <img style={{ width: '30px', height: '10px' }} src={actualamount} alt="bluebox" />
                <p style={{ fontSize: '13px', color: '#B2B2B2' }}>Amount to be Collected</p>
              </div>
              <div className="AmounttobeCollected" style={{
                display: "flex",
                alignItems: "center",
                gap: "15px"
              }}>
                <img style={{ width: '30px', height: '10px' }} src={bluebox} alt="bluebox" />
                <p style={{ fontSize: '13px', color: '#B2B2B2' }}>Actual Amount Collected</p>
              </div>
            </div>
          </div>
          <div className='linechart'>
            <LineChart />
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
