import React, { useState, useEffect } from 'react';
import './TransactionTable2.css';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
const rowsPerPage = 10;

const ActiveEventtable = ({ data }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [maxVisiblePages, setMaxVisiblePages] = useState(15);
    const [allActiveEvents, setAllActiveEvents] = useState([]);
    const totalPages = Math.ceil(data.length / rowsPerPage);

    console.log("allActiveEvents", allActiveEvents);


    // const instance = axios.create({
    //     baseURL: 'https://dev-zomato-service.radianterp.in', 
    //     // timeout: 10000, 
    //     headers: {
    //         'Content-Type': 'application/json'
    //     }
    // });

    const getAllActiveEvents = async () => {
        try {
            const response = await axios.post(`https://dev-zs-service.radiantcms.in/Routes/Router.php?action=GetActiveEvents`, {
                mobile: 8098406476,
            })
            if (response.status === 200) {
                setAllActiveEvents(response.data.data)
            } else {
                console.log("error fetch data");
            }
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getAllActiveEvents()
    }, [])

    useEffect(() => {
        const handleResize = () => {
            setMaxVisiblePages(window.innerWidth < 850 ? 3 : 15);
        };

        handleResize(); // Set initial value
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const getPaginationRange = () => {
        const pages = [];

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else if (maxVisiblePages === 3) {
            // Responsive minimal pagination
            if (currentPage > 2) pages.push(1, 'start-ellipsis');
            pages.push(currentPage);
            if (currentPage < totalPages - 1) pages.push('end-ellipsis', totalPages);
        } else {
            const sideCount = 2;
            let start = Math.max(currentPage - sideCount, 2);
            let end = Math.min(currentPage + sideCount, totalPages - 1);

            if (currentPage <= 5) {
                start = 2;
                end = 8;
            } else if (currentPage >= totalPages - 4) {
                start = totalPages - 7;
                end = totalPages - 1;
            }

            pages.push(1);
            if (start > 2) pages.push('start-ellipsis');
            for (let i = start; i <= end; i++) {
                pages.push(i);
            }
            if (end < totalPages - 1) pages.push('end-ellipsis');
            pages.push(totalPages);
        }

        return pages;
    };

    const startIndex = (currentPage - 1) * rowsPerPage;
    const currentRows = data.slice(startIndex, startIndex + rowsPerPage);

    return (
        <div className="tabledata">
            <table className="transaction-table">
                <thead>
                    <tr>
                        <th>Sr.No</th>
                        <th>Event ID</th>
                        <th>Event Name</th>
                        <th>Event Address </th>
                        <th>Event Date  </th>

                        <th>Action </th>
                    </tr>
                </thead>
                <tbody>
                    {allActiveEvents.map((row, index) => (
                        <tr key={row.id} className={index % 2 === 0 ? 'even-row' : 'odd-row'}>
                            <td>{index + 1}</td>
                            <td>{row.event_id}</td>
                            <td>{row.event_name}</td>
                            <td>{row.complete_address}</td>
                            <td>{row.event_start_date}</td>
                            <td>
                                {/* <NavLink to='/StaffDashboardPage/Currentevent' className="enter-button">
                                    {row.action}
                                </NavLink>  */}
                                <NavLink to={`/StaffviewCurrentevent/${row}`} className="enter-button">
                                    <button>Enter</button>
                                </NavLink>
                            </td>

                            {/* </td> */}
                            {/* <NavLink to={`/StaffviewCurrentevent/${row.eventid}`} className="enter-button">
                                    {row.action}
                                </NavLink> </td> */}

                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="pagination">
                <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="nav-button"
                >
                    &lt; Prev
                </button>

                {getPaginationRange().map((item, index) => {
                    if (item === 'start-ellipsis' || item === 'end-ellipsis') {
                        return <span key={index} className="ellipsis">...</span>;
                    }
                    return (
                        <button
                            key={index}
                            onClick={() => setCurrentPage(item)}
                            className={`page-button ${currentPage === item ? 'active' : ''}`}
                        >
                            {item}
                        </button>
                    );
                })}

                <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="nav-button"
                >
                    Next &gt;
                </button>
            </div>
        </div >
    );
};

export default ActiveEventtable;