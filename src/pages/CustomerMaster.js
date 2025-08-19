import React, { useState, useEffect } from 'react';
import './CustomerMaster.css';
import Menubar from '../components/Menubar';
import Addressbar from '../components/Addressbar';
import TransactionTable2 from '../components/TransactionTable2';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { NavLink } from 'react-router-dom';

const CustomerMaster = () => {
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
            pickupdate: '07 - 06 - 2025',
            pickupamount: 9584236,
            receiptNumber: 10000,
            View: (
                <>
                    <NavLink to='/customer-master/PrintPage'>

                        <button className="action view"><i className="fa fa-print"></i></button>
                    </NavLink>

                </>
            )
        },
        {
            sr: 2,
            eventid: 'RAD658254',
            eventname: 'KR Mall Event',
            pickupdate: '07 - 06 - 2025',
            pickupamount: 7668235,
            receiptNumber: 2000000,
            View: (
                <>
                    <NavLink to='/customer-master/PrintPage'>

                        <button className="action view"><i className="fa fa-print"></i></button>
                    </NavLink>
                </>
            )
        },
        {
            sr: 3,
            eventid: 'RAD658254',
            eventname: 'NK Mall Event',
            pickupdate: '07 - 06 - 2025',
            pickupamount: 558863,
            receiptNumber: 3000000,
            View: (
                <>
                    <NavLink to='/customer-master/PrintPage'>

                        <button className="action view"><i className="fa fa-print"></i></button>
                    </NavLink>
                </>
            )
        }
    ]);


    // ✅ Export function
    const exportToExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(tableData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');

        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const file = new Blob([excelBuffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });

        saveAs(file, 'Transactions.xlsx');
    };

    return (
        <div className="dashboard-container">
            <Menubar isDarkMode={isDarkMode} />
            <div className="right-content">
                <Addressbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
                <div className="Transactionsdtlscontent">
                    <div className="table-header">
                        <span className="tabletitle">Transactions Details</span>

                        <div className="date-range">
                            <div className="from">
                                <span className="label">From</span>
                                <input type="date" className="date-input" />
                            </div>
                            <div className="to">
                                <span className="label">To</span>
                                <input type="date" className="date-input" />
                            </div>
                        </div>

                        <div className="actions">

                            <button className="filter-button">
                                <span className="databutton">Get Data</span>
                            </button>
                            <div className="ExportExcelbut">
                                <button className="exportbutton" onClick={exportToExcel}>
                                    <span className="export-text">Export Excel</span>
                                </button>
                            </div>


                        </div>
                    </div>

                </div>


                <div className="Transactionsdtls2" >
                    <TransactionTable2 data={tableData} />
                </div>

            </div>
        </div>
    );
};

export default CustomerMaster;