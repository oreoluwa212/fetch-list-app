import React from 'react';

const UserCard = ({ user, onViewDetails }) => {
    return (
        <div className="user-card">
            <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
                <h3>{user.name}</h3>
                <p className="user-email">{user.email}</p>
                <p className="user-company">{user.company?.name}</p>
            </div>
            <button
                onClick={() => onViewDetails(user)}
                className="view-details-btn"
            >
                View Details
            </button>
        </div>
    );
};

export default UserCard;