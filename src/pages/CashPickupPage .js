import React, { useState, useEffect, useRef } from 'react';
import Menubar from '../components/Menubar';
import './Cashpickup.css';
import Addressbar from '../components/Addressbar';
import Upload from "../assets/images/upload.png";
import TransactionTable from '../components/TransactionTable';
import Fileicon from '../assets/images/Initiate RequestL.png';
import Downloadicon from '../assets/images/downloadicon.png';
import EditEventModal from '../components/EditEventModal '; // adjust path if needed
import DeleteConfirmModal from '../components/DeleteConfirmModal';

const CashPickupPage = () => {

    const [isDarkMode, setIsDarkMode] = useState(() => {
        return localStorage.getItem('isDarkMode') === 'true';
    });
    useEffect(() => {
        document.body.classList.toggle('dark-mode', isDarkMode);
        localStorage.setItem('isDarkMode', isDarkMode);
    }, [isDarkMode]);

    // newfile for edit popup
    const [showEditModal, setShowEditModal] = useState(false);
    const [editData, setEditData] = useState({});

    const [readOnlyMode, setReadOnlyMode] = useState(false);


    const handleEdit = (rowData) => {
        setEditData(rowData);
        setReadOnlyMode(false); // editable mode
        setShowEditModal(true);
    };


    const handleView = (rowData) => {
        setEditData(rowData);
        setReadOnlyMode(true); // view-only mode
        setShowEditModal(true);
    };



    const handleFieldChange = (field, value) => {
        setEditData(prev => ({ ...prev, [field]: value }));
    };

    const handleUpdate = () => {
        setTableData(prevData =>
            prevData.map(row =>
                row.eventid === editData.eventid ? {
                    ...row,
                    ...editData,
                    Feasibility: (
                        <span className={`status ${editData.feasibilityStatus.toLowerCase()}`}>
                            {editData.feasibilityStatus.toUpperCase()}
                        </span>
                    ),
                    Action: (
                        <>
                            <button className="action view" onClick={() => handleView(row)}>
                                <i className="fa fa-eye"></i>
                            </button>
                            <button className="action edit" onClick={() => handleEdit(editData)}><i className="fa fa-pencil-alt"></i></button>
                            {editData.feasibilityStatus === 'pending' && (
                                <button className="action delete"><i className="fa fa-trash-alt"></i></button>
                            )}
                        </>
                    )
                } : row
            )
        );
        setShowEditModal(false);
    };

    // newfile for edit popup

    // newfile for delete popup
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [rowToDelete, setRowToDelete] = useState(null);

    const handleConfirmDelete = () => {
        setTableData(prevData => prevData.filter(row => row.eventid !== rowToDelete.eventid));
        setShowDeleteModal(false);
        setRowToDelete(null);
    };

    // newfile for delete popup

    const rawData = [
        {
            sr: 1,
            eventid: 'RAD658254',
            eventname: 'VR Mall Event',
            startdate: '07 - 06 - 2025',
            enddate: '09 - 06 - 2025',
            pickupamount: 9584236,
            feasibilityStatus: 'yes'
        },
        {
            sr: 2,
            eventid: 'RAD658255',
            eventname: 'KR Mall Event',
            startdate: '07 - 06 - 2025',
            enddate: '09 - 06 - 2025',
            pickupamount: 7668235,
            feasibilityStatus: 'no'
        },
        {
            sr: 3,
            eventid: 'RAD658256',
            eventname: 'NK Mall Event',
            startdate: '07 - 06 - 2025',
            enddate: '09 - 06 - 2025',
            pickupamount: 558863,
            feasibilityStatus: 'pending'
        }
    ];

    const [tableData, setTableData] = useState(
        rawData.map((row) => ({
            ...row,
            Feasibility: (
                <span className={`status ${row.feasibilityStatus.toLowerCase()}`}>
                    {row.feasibilityStatus.toUpperCase()}
                </span>
            ),
            Action: (
                <>
                    <button className="action view" onClick={() => handleView(row)}>
                        <i className="fa fa-eye"></i>
                    </button>
                    <button className="action edit" onClick={() => handleEdit(row)}><i className="fa fa-pencil-alt"></i></button>
                    {row.feasibilityStatus === 'pending' && (
                        <button className="action delete" onClick={() => {
                            setRowToDelete(row);
                            setShowDeleteModal(true);
                        }}>
                            <i className="fa fa-trash-alt"></i>
                        </button>
                    )}

                </>
            )
        }))
    );

    // submitfilealert
    const fileInputRef = useRef(null);

    const handleSubmit = () => {
        const file = fileInputRef.current.files[0];
        if (!file) {
            alert('Please select a file');
            return;
        }
        // Handle file submit logic here
        console.log('Selected file:', file);
    }



    return (
        <div className="dashboard-container">
            <Menubar isDarkMode={isDarkMode} />
            <div className="right-content">
                <Addressbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
                <div className="initialreqcontent">
                    <p style={{ fontFamily: 'Poppins_700', textAlign: 'center' }}>Easily schedule multiple pickups in one go by uploading your prepared Excel file.</p>
                    <p style={{ fontFamily: 'Poppins_700', textAlign: 'center', display: "flex", justifyContent: 'center' }}> <span> <img style={{ width: "24px" }} src={Upload} alt="upload" /> </span> Ready to Upload? </p>
                    <p style={{ fontFamily: 'Poppins_700', textAlign: 'center' }}>Please use the below upload option to schedule your pickups now!</p>

                    {/* <div className="selectfile">
                        <input type="file" className="file-input" accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" />
                        <div className="selectfilemove">Select file <span> <img className='fileicon' src={Fileicon} alt="file" />  </span></div>
                        <button className="subbutton"><p className='submit'>Submit</p></button>
                    </div> */}
                    <div className="selectfile">
                        <input
                            type="file"
                            className="file-input"
                            ref={fileInputRef}
                            accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                        />
                        <div className="selectfilemove">
                            Select file
                            <span>
                                <img className="fileicon" src={Fileicon} alt="file" />
                            </span>
                        </div>
                        <button className="subbutton" onClick={handleSubmit}>
                            <p className="submit">Submit</p>
                        </button>
                    </div>

                </div>


                <div className="containerinitial">
                    <p className='Validating'>Validating file example.xlsx</p>
                    <div className="note">
                        <p style={{ color: '#E33D4A', fontFamily: 'Poppins_700' }}>Note : Things to Remember</p>
                        <a
                            href="/sample_template.xlsx"
                            download
                            className="downloadsample"
                            style={{
                                color: isDarkMode ? '#2D8AC9' : '#3B2A68',
                                fontFamily: 'Poppins_700',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            Download Sample Template file
                            <img
                                style={{ width: '20px', height: '20px' }}
                                src={Downloadicon}
                                alt="Downloadicon"
                            />
                        </a>

                    </div>
                    <div className="noteslist">
                        <ul style={{ color: '#E33D4A', fontFamily: 'Poppins_500', listStyleType: 'none', paddingLeft: 0 }}>
                            <li style={{ marginBottom: '15px' }}>&#9670; Only .xlsx formats are accepted.</li>
                            <li style={{ marginBottom: '15px' }}>&#9670; Make sure all required fields are filled out correctly.</li>
                            <li style={{ marginBottom: '15px' }}>&#9670; Pickup dates must not be in the past.</li>
                        </ul>
                    </div>
                    <div className="Transactionsdtls" >
                        <div className="reqstatus">
                            <p className='reqstats'>Request Status</p>
                            <TransactionTable data={tableData} />

                            <EditEventModal
                                show={showEditModal}
                                onClose={() => setShowEditModal(false)}
                                formData={editData}
                                onChange={handleFieldChange}
                                onUpdate={handleUpdate}
                                readOnly={readOnlyMode}
                                onEditClick={() => setReadOnlyMode(false)} // Switch to edit mode from view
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

        </div>


    );
};

export default CashPickupPage;