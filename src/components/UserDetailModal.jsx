import React from 'react';
import { Mail, Phone, Globe, MapPin, Building, X } from 'lucide-react';

const UserDetailModal = ({ user, isOpen, onClose }) => {
    if (!isOpen || !user) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{user.name}</h2>
                    <button onClick={onClose} className="close-btn">
                        <X size={24} />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="user-detail-section">
                        <div className="detail-item">
                            <Mail size={20} />
                            <span>{user.email}</span>
                        </div>
                        <div className="detail-item">
                            <Phone size={20} />
                            <span>{user.phone}</span>
                        </div>
                        <div className="detail-item">
                            <Globe size={20} />
                            <span>{user.website}</span>
                        </div>
                    </div>

                    <div className="user-detail-section">
                        <h3><MapPin size={20} /> Address</h3>
                        <div className="address-info">
                            <p>{user.address?.street}, {user.address?.suite}</p>
                            <p>{user.address?.city}, {user.address?.zipcode}</p>
                        </div>
                    </div>

                    <div className="user-detail-section">
                        <h3><Building size={20} /> Company</h3>
                        <div className="company-info">
                            <h4>{user.company?.name}</h4>
                            <p className="company-catchphrase">"{user.company?.catchPhrase}"</p>
                            <p>{user.company?.bs}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetailModal;