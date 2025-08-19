import React, { useState, useEffect } from 'react';
import './StaffviewCurrentevent.css';
import StaffMenubar from '../components/StaffMenubar';
import StaffAddressbar from '../components/StaffAddressbar';
import { NavLink } from 'react-router-dom';
import Leftarrow from '../assets/images/arrow-left-bold.png';
import Truck from '../assets/images/truck-delivery.png'
import StaffPickupTable from '../components/StaffPickupTable';
import EditCashpickup from '../components/EditCashpickup';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

const StaffviewCurrentevent = () => {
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




    // amountcalculate

    const [pickupAmount, setPickupAmount] = useState('');
    const [receiptNumber, setReceiptNumber] = useState('');
    const [denominations, setDenominations] = useState({
        '500': '',
        '200': '',
        '100': '',
        '50': '',
        '20': '',
        '10': '',
        '5': '',
        'coins': '',
    });
    const [difference, setDifference] = useState(0);

    const handleDenominationChange = (value, key) => {
        const count = parseInt(value) || 0;
        setDenominations(prev => ({
            ...prev,
            [key]: count,
        }));
    };

    useEffect(() => {
        const values = {
            '500': 500,
            '200': 200,
            '100': 100,
            '50': 50,
            '20': 20,
            '10': 10,
            '5': 5,
            'coins': 1,
        };

        let totalCollected = 0;

        Object.keys(denominations).forEach(key => {
            const count = parseInt(denominations[key]) || 0;
            totalCollected += count * values[key];
        });

        const pickup = parseInt(pickupAmount) || 0;
        setDifference(pickup - totalCollected);
    }, [denominations, pickupAmount]);


    const [tableData, setTableData] = useState([
        { sr: 1, eventid: 'RAD658254', pickupamount: 52000, pickupdate: '07-06-2025' },
        { sr: 2, eventid: 'RAD658254', pickupamount: 48000, pickupdate: '09-06-2025' },
        { sr: 3, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' }, { sr: 4, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 5, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 6, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 7, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 8, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 9, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 10, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 11, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 12, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' },
        { sr: 13, eventid: 'RAD658254', pickupamount: 5600, pickupdate: '13-06-2025' }
    ]);

    const [deleteIndex, setDeleteIndex] = useState(null);


    const [showForm, setShowForm] = useState(false);

    // submit button function
    const handleSubmit = () => {
        setPickupAmount('');
        setReceiptNumber('');
        setDenominations({
            '500': '',
            '200': '',
            '100': '',
            '50': '',
            '20': '',
            '10': '',
            '5': '',
            'coins': '',
        });
    };

    // newfile for delete popup
    const [showDeleteModal, setShowDeleteModal] = useState(false);


    const handleConfirmDelete = () => {
        if (deleteIndex !== null) {
            setTableData(prevData => prevData.filter((_, i) => i !== deleteIndex));
            setDeleteIndex(null);
            setShowDeleteModal(false);
        }
    };

    const [showPickupModal, setShowPickupModal] = useState(false);



    return (
        <div className="dashboard-container">
            <StaffMenubar isDarkMode={isDarkMode} />
            <div className="right-content">
                <StaffAddressbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
                <div className="currenteventcont">
                    <div className="titlebox2">
                        <NavLink to='/StaffDashboardPage'>
                            <img className='leftarrow' src={Leftarrow} alt="Leftarrow" />
                        </NavLink>
                        <p> Event Details</p>
                    </div>
                    <div className="eventdetails">
                        <div className="lefteventdtls">
                            <p><span className="label">Event Name</span><span className="value">VR Mall Event 7</span></p>
                            <p><span className="label">Event ID</span><span className="value">RCMS2454876</span></p>
                            <p><span className="label">Complete Address</span><span className="value">Jawaharlal Nehru Salai, Thirumangalam, Anna Nagar, Chennai, Tamil Nadu 600040.</span></p>
                        </div>

                        <div className="righteventdtls">
                            <p> <span className="label">Contact Details 1</span> <span className="value">+91 - 9500000095</span></p>
                            <p> <span className="label">Contact Details 2 </span><span className="value">+91 - 7874894783</span></p>
                            <p> <span className="label">Event Spoc E-mail</span> <span className="value"> example@domain.com</span></p>
                        </div>
                    </div>

                </div>
                <div className="initiatepickupfull">
                    <div className="initiatepickup">
                        <img src={Truck} alt="truck" /> <span>Ready to Initiate Your Pickups?</span>
                    </div>
                    <p> Click the<span
                        className='initiatepickupbuttonspan'
                        style={{ cursor: 'pointer' }}
                        onClick={() => setShowForm(prev => !prev)}

                    >
                        Initiate Pickup
                    </span> button to get started!</p>

                    {showForm && (<div className="initiatepickupform-wrapper">
                        <div className="initiatepickupform">
                            <div className="formfirstrow">
                                <div className="formgrp">
                                    <label>Pickup Amount</label>
                                    <input
                                        type="number"
                                        value={pickupAmount}
                                        onChange={e => setPickupAmount(e.target.value)}
                                    />
                                </div>
                                <div className="formgrp">
                                    <label>Receipt Number</label>
                                    <input
                                        type="text"
                                        value={receiptNumber}
                                        onChange={e => setReceiptNumber(e.target.value)}
                                    />
                                </div>
                            </div>

                            <p>Denominations</p>
                            <div className="moneycollected">
                                {[
                                    ['500', '20'],
                                    ['200', '10'],
                                    ['100', '5'],
                                    ['50', 'coins'],
                                ].map((pair, i) => (
                                    <div className="firstclm" key={i}>
                                        <div className="secondformgrp">
                                            <label>{pair[0]} X</label>
                                            <input
                                                type="number"
                                                value={denominations[pair[0]]}
                                                onChange={e => handleDenominationChange(e.target.value, pair[0])}
                                            />
                                        </div>
                                        <div className="thirdformgrp">
                                            <label>{pair[1] === 'coins' ? 'Coins' : `${pair[1]} X`}</label>
                                            <input
                                                type="number"
                                                value={denominations[pair[1]]}
                                                onChange={e => handleDenominationChange(e.target.value, pair[1])}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="difference">
                                <label>Difference</label>
                                <input type="text" value={difference} readOnly />
                            </div>

                            <div
                                className="submitbutton"
                                onClick={() => {
                                    handleSubmit();
                                    setShowForm(false);
                                }}
                            >
                                <span>Submit</span>
                            </div>

                        </div>
                    </div>)}

                    <div className="activeeventtable">
                        {/* <StaffPickupTable data={tableData} /> */}
                        <StaffPickupTable
                            data={tableData}
                            onDeleteClick={(index) => {
                                setDeleteIndex(index);
                                setShowDeleteModal(true);
                            }} onEditClick={() => setShowPickupModal(true)}
                        />

                        <EditCashpickup
                            show={showPickupModal}
                            onClose={() => setShowPickupModal(false)}
                            pickupAmount={pickupAmount}
                            setPickupAmount={setPickupAmount}
                            receiptNumber={receiptNumber}
                            setReceiptNumber={setReceiptNumber}
                            denominations={denominations}
                            handleDenominationChange={handleDenominationChange}
                            difference={difference}
                            handleSubmit={handleSubmit}
                        />


                        <DeleteConfirmModal
                            show={showDeleteModal}
                            onCancel={() => setShowDeleteModal(false)}
                            onConfirm={handleConfirmDelete}
                        />

                    </div>




                </div>




            </div>
        </div>
    );
};

export default StaffviewCurrentevent;