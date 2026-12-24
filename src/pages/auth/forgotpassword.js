import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Forgotpassword() {
  const navigate = useNavigate();
  const [formdata, setdata] = useState({ email: '' });
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [resetToken, setResetToken] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  useEffect(() => {
    if (resendSeconds <= 0) return undefined;
    const timer = setTimeout(() => setResendSeconds((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendSeconds]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setdata((current) => ({ ...current, [name]: value }));
  };

  const showMessage = (text, error = false) => {
    setMessage(text);
    setIsError(error);
  };

  const sendOtp = async (e) => {
    e?.preventDefault();
    if (!otpSent && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formdata.email.trim())) {
      showMessage('Please enter a valid email address.', true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post("http://localhost:5000/api/resetpass", formdata);
      if (response.data.sts === 0) {
        setOtpSent(true);
        setOtpVerified(false);
        setOtp('');
        setResendSeconds(60);
      }
      showMessage(response.data.message);
    } catch (error) {
      showMessage(error.response?.data?.message || "Unable to request a password reset.", true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await axios.post("http://localhost:5000/api/verifyresetotp", {
        email: formdata.email,
        otp
      });
      if (response.data.sts === 0) {
        setResetToken(response.data.resetToken);
        setOtpVerified(true);
      }
      showMessage(response.data.message);
    } catch (error) {
      showMessage(error.response?.data?.message || "Unable to verify OTP.", true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      showMessage("Password must contain at least 8 characters.", true);
      return;
    }
    if (newPassword !== confirmPassword) {
      showMessage("Passwords do not match.", true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post("http://localhost:5000/api/resetpassword", {
        resetToken,
        newPassword
      });
      showMessage(response.data.message);
      setTimeout(() => navigate('/login', { replace: true }), 1200);
    } catch (error) {
      showMessage(error.response?.data?.message || "Unable to reset password.", true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitHandler = otpVerified ? resetPassword : (otpSent ? verifyOtp : sendOtp);

  return (
    <form className="register-form" onSubmit={submitHandler}>
      <h3>Forgot Password</h3>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" name="email" value={formdata.email} onChange={handleChange}
          disabled={otpSent} placeholder="Enter your email" required />
      </div>

      {otpSent && !otpVerified && (
        <div className="form-group">
          <label htmlFor="otp">Enter OTP</label>
          <input type="text" id="otp" name="otp" value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Enter 6-digit OTP" inputMode="numeric" required />
          <button type="button" className="resend-otp-btn" onClick={sendOtp}
            disabled={isSubmitting || resendSeconds > 0} aria-live="polite">
            {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : 'Resend OTP'}
          </button>
        </div>
      )}

      {otpVerified && (
        <>
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input type="password" id="newPassword" value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)} required />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)} required />
          </div>
        </>
      )}

      {message && (
        <div className={`auth-feedback ${isError ? 'auth-feedback-error' : 'auth-feedback-success'}`}
          role={isError ? 'alert' : 'status'} aria-live="polite">
          {message}
        </div>
      )}

      <button type="submit" className="register-btn"
        disabled={isSubmitting || (otpSent && !otpVerified && otp.length !== 6)}>
        {isSubmitting
          ? 'Please wait...'
          : otpVerified
            ? 'Reset Password'
            : otpSent
              ? 'Verify OTP'
              : 'Send OTP'}
      </button>
    </form>
  );
}
