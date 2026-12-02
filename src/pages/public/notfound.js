import React from 'react';
import logo from '../../assets/notfound.png';
import '../../css/style.css';

export default function notfound() {
    return (
        <div className='notfound'>
            <img src={logo} alt="Company Logo" />;
        </div>
    )
}
