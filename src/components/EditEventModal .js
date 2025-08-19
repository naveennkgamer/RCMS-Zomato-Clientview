import React from 'react';
import './EditEventModal.css';

const EditEventModal = ({ show, onClose, formData, onChange, onUpdate, readOnly, onEditClick }) => {
    if (!show) return null;

    // Render one input field with optional read-only behavior
    const renderInput = (label, value, field, type = 'text') => (
        <div className="form-group" id="editpopupreq">
            <label>{label}</label>
            <input
                type={type}
                value={value || ''}
                readOnly={readOnly}
                onChange={e => !readOnly && onChange(field, e.target.value)}
            />
        </div>
    );

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2 className="modal-title">{readOnly ? 'VIEW EVENT REQUEST' : 'EDIT EVENT REQUEST'}</h2>

                <div className="modal-form">
                    <div className="form-row">
                        {renderInput('Event Name', formData.eventname, 'eventname')}
                        {renderInput('Event ID', formData.eventid, 'eventid')}
                        {renderInput('Complete Address', formData.address, 'address')}
                    </div>

                    <div className="form-row">
                        {renderInput('Pincode', formData.pincode, 'pincode')}
                        {renderInput('City / District Name', formData.city, 'city')}
                        {renderInput('State', formData.state, 'state')}
                    </div>

                    <div className="form-row">
                        {renderInput('Start Date', formData.startdate, 'startdate', 'date')}
                        {renderInput('End Date', formData.enddate, 'enddate', 'date')}
                        {renderInput('Pickup Time', formData.pickuptime, 'pickuptime')}
                    </div>

                    <div className="form-row">
                        {renderInput('Expected Amount', formData.amount, 'amount')}
                        {renderInput('Spoc Contact', formData.spoc1, 'spoc1')}
                        {renderInput('Spoc 2 Contact', formData.spoc2, 'spoc2')}
                    </div>

                    <div className="form-rowemail">
                        {renderInput('Email ID', formData.email, 'email')}
                    </div>

                    <div className="modal-actions">
                        <button onClick={onClose} className="cancel-btn">CANCEL</button>
                        {readOnly ? (
                            <button className="update-btn" onClick={onEditClick}>EDIT</button>
                        ) : (
                            <button className="update-btn" onClick={onUpdate}>UPDATE</button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditEventModal;
