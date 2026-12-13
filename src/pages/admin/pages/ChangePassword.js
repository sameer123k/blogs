import React, { useState } from "react";
import axios from 'axios';

export default function ChangePassword() {

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setData] = useState('');

    const addValue = (e) => {
        const { name, value } = e.target;
        setData((formData) => ({
            ...formData,
            [name]: value,
        }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        console.log(formData);

        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            const response = await axios.post(process.env.REACT_APP_changepassword, formData);
            console.log(response);

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form className="register-form" onSubmit={handleSubmit}>


            <div className="form-group">
                <label htmlFor="Old Password">Old Password</label>
                <input type="password" id="Old-Password" name="Old Password" onChange={addValue}
                    placeholder="Old Password" required />
            </div>

            <div className="form-group">
                <label htmlFor="New Password">New Password</label>
                <input type="password" id="New-Password" name="New Password" onChange={addValue}
                    placeholder="Old Password" required />
            </div>


            <button type="submit" className="register-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>


        </form>
    );
}
