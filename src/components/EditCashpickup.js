import React from 'react';
import './EditCashpickup.css';

const EditCashpickup = ({
    show,
    onClose,
    pickupAmount,
    setPickupAmount,
    receiptNumber,
    setReceiptNumber,
    denominations,
    handleDenominationChange,
    difference,
    handleSubmit,
}) => {
    if (!show) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2 className="modal-title">EDIT PICKUP DETAILS</h2>

                <div className="modal-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Pickup Amount</label>
                            <input
                                type="number"
                                value={pickupAmount}
                                onChange={e => setPickupAmount(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Receipt Number</label>
                            <input
                                type="text"
                                value={receiptNumber}
                                onChange={e => setReceiptNumber(e.target.value)}
                            />
                        </div>
                    </div>

                    <p style={{ fontWeight: 'bold', marginTop: '1rem' }}>Denominations</p>
                    <div className="denomination-grid">
                        {[
                            ['500', '20'],
                            ['200', '10'],
                            ['100', '5'],
                            ['50', 'coins'],
                        ].map(([left, right], i) => (
                            <div className="denomination-row" key={i}>
                                <div className="form-group">
                                    <label>{left} X</label>
                                    <input
                                        type="number"
                                        value={denominations[left]}
                                        onChange={e => handleDenominationChange(e.target.value, left)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>{right === 'coins' ? 'Coins' : `${right} X`}</label>
                                    <input
                                        type="number"
                                        value={denominations[right]}
                                        onChange={e => handleDenominationChange(e.target.value, right)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="form-group">
                        <label>Difference</label>
                        <input type="text" value={difference} readOnly />
                    </div>

                    <div className="modal-actions">
                        <button onClick={onClose} className="cancel-btn">Cancel</button>
                        <button
                            onClick={() => {
                                handleSubmit();
                                onClose();
                            }}
                            className="submit-btn"
                        >
                            Update
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditCashpickup;
