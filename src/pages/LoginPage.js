import React, { useState } from 'react';
import './LoginPage.css';
import bgImage from '../assets/images/BG.png';
import loginImage from '../assets/images/login.png';
import logoImage from '../assets/images/radiant_1.png';
import refreshicon from '../assets/images/refreshicon.png';
import { NavLink } from 'react-router-dom';

const LoginPage = () => {
    const generateCaptcha = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 7; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    };

    const [captcha, setCaptcha] = useState(generateCaptcha());
    const refreshCaptcha = () => setCaptcha(generateCaptcha());

    const [userType, setUserType] = useState('manager'); // default is manager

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

                    {/* Switch Tabs */}
                    <div className="user-type-tabs">
                        <button
                            className={userType === 'manager' ? 'active-tab' : ''}
                            onClick={() => setUserType('manager')}
                        >
                            Manager
                        </button>
                        <button
                            className={userType === 'staff' ? 'active-tab' : ''}
                            onClick={() => setUserType('staff')}
                        >
                            Staff
                        </button>
                    </div>

                    <form className='formloginpage' style={{ alignself: "normal" }} >
                        {userType === 'manager' ? (
                            <>
                                <div className="form-group">
                                    <input type="text" id="username" placeholder="Username" />
                                </div>
                                <div className="form-group">
                                    <input type="password" id="password" placeholder="Password" />
                                </div>
                                <div className="form-group">
                                    <div className="captcha-input-wrapper">
                                        <input type="text" id="security-code" placeholder="Security Image" />
                                        <span
                                            className="captchaword"
                                            // onClick={refreshCaptcha}
                                            title="Click to refresh captcha"

                                        >
                                            {captcha}
                                        </span> <span className="captcha"
                                            onClick={refreshCaptcha}><img style={{ width: '20px', height: '20px', marginLeft: "5px", cursor: 'pointer' }} src={refreshicon} alt="refreshicon" /></span>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="form-group">
                                <input type="number" id="phone" placeholder="Phone Number" className="no-spinner" />
                            </div>
                        )}

                        <div style={{ textAlign: "center" }}>
                            {userType === 'manager' ? (
                                <button
                                    type="button"
                                    className="login-btn"
                                    onClick={() => {
                                        const usernameInput = document.getElementById("username");
                                        const passwordInput = document.getElementById("password");
                                        const codeInput = document.getElementById("security-code");

                                        const username = usernameInput.value.trim();
                                        const password = passwordInput.value.trim();
                                        const code = codeInput.value.trim();

                                        refreshCaptcha();

                                        if (!username) {
                                            alert("Please fill the Username field.");
                                        } else if (!password) {
                                            alert("Please fill the Password field.");
                                        } else if (!code) {
                                            alert("Please fill the Security Code field.");
                                        } else if (code !== captcha) {
                                            alert("Incorrect captcha. Please try again.");
                                            usernameInput.value = "";
                                            passwordInput.value = "";
                                            codeInput.value = "";
                                        } else {
                                            document.querySelector(".login-btn-navlink").click();
                                        }
                                    }}
                                >
                                    LOGIN
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="login-btn"
                                    onClick={() => {
                                        const phone = document.getElementById("phone").value.trim();
                                        if (!phone) {
                                            alert("Please enter your Phone Number.");
                                        } else {
                                            alert("OTP sent to your phone number.");
                                            document.querySelector(".otppage-btn-navlink").click();
                                        }
                                    }}
                                >
                                    GET OTP
                                </button>
                            )}

                            <NavLink to="/OtpPage" className="otppage-btn-navlink" style={{ display: "none" }} />
                            <NavLink to="/CaptchaPages" className="login-btn-navlink" style={{ display: "none" }} />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
