
import React from 'react';
import './DeleteConfirmModal.css'; // Create and style this CSS file

const DeleteConfirmModal = ({ show, onCancel, onConfirm }) => {
    if (!show) return null;

    return (
        <div className="modal-overlay">
            <div className="delete-modal">
                <h2 className="delete-title">DELETE REQUEST</h2>
                <p className="delete-msg">Do you wish to proceed with deleting this request?</p>
                <div className="modal-buttons">
                    <button className="btn cancel" onClick={onCancel}>CANCEL</button>
                    <button className="btn delete" onClick={onConfirm}>DELETE</button>
                </div>
            </div>
        </div>
    );
};

export default DeleteConfirmModal;
