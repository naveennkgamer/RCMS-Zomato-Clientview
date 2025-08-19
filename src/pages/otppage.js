import React, { useState, useRef } from 'react';
import './OtpPage.css';
import bgImage from '../assets/images/BG.png';
import loginImage from '../assets/images/login.png';
import logoImage from '../assets/images/radiant_1.png';
import { NavLink } from 'react-router-dom';

const OtpPage = () => {
    //  otp logic
    const [otp, setOtp] = useState(Array(6).fill(''));
    const otpRefs = useRef([]);

    const handleOtpChange = (e, index) => {
        const value = e.target.value.replace(/\D/, '');
        if (!value) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    };


    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace') {
            e.preventDefault(); // prevent normal backspace behavior
            const newOtp = [...otp];

            if (otp[index]) {
                newOtp[index] = '';
                setOtp(newOtp);
            } else if (index > 0) {
                newOtp[index - 1] = '';
                setOtp(newOtp);
                otpRefs.current[index - 1]?.focus();
            }
        }
    };

    const handleLogin = () => {
        if (otp.some((digit) => digit === '')) {
            alert("Please fill the OTP properly.");
        } else {
            alert("OTP submitted successfully."); // Or trigger actual validation
        }
    };

    const handleResend = () => {
        alert("OTP is resended.");
        // Optionally, you could also reset OTP state here:
        // setOtp(Array(6).fill(''));
    };



    return (
        <div
            className="body"
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: 'fixed',
                backgroundPosition: 'center',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh'
            }}
        >
            <div className="container">
                <div className="left-side">
                    <img src={loginImage} alt="Login Illustration" />
                </div>
                <div className="right-side">
                    <img src={logoImage} alt="Radiant Logo" className="logo" />
                    <h1>RADIANT</h1>
                    <h3>CASH MANAGEMENT SERVICES.LTD</h3>
                    <p className='verify'>VERIFY PHONE</p>
                    <p className='otptext1'>OTP sent to +91-95******87</p>
                    <div className="otp-container">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                type="text"
                                maxLength={1}
                                value={digit}
                                ref={(el) => (otpRefs.current[index] = el)}
                                onChange={(e) => handleOtpChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                className="otp-input"
                            />
                        ))}
                    </div>
                    <p className='otptext2'> Enter 6-digit OTP</p>
                    <NavLink to="/StaffDashboardPage" >
                        <button
                            type="button"
                            className="login-btn"
                            onClick={handleLogin}
                        >
                            Login
                        </button>
                    </NavLink>

                    <p className='receive '>Didn’t Receive OTP?<span className='request' onClick={handleResend}>Request again</span></p>



                </div>
            </div>
        </div>
    );
};

export default OtpPage;
