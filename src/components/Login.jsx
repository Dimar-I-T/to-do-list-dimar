import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import toast, { Toaster } from "react-hot-toast";

export default function SignUp() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: null,
        password: null,
    })

    const [kosong, setKosong] = useState({
        email: false,
        password: false
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (value.trim() !== "") {
            setKosong((prev) => ({ ...prev, [name]: false }));
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const emailAda = kosong.email === false;
        const passwordAda = kosong.password === false;

        if (emailAda && passwordAda) {
            const response = await fetch('https://to-do-list-dimar-backend.vercel.app/auth/login', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                }),
                credentials: "include"
            })

            const data = await response.json();
            localStorage.removeItem('token');
            if (data.success) {
                toast.success("Successfully logged in.", {
                    iconTheme: {
                        primary: '#7AB3CC'
                    }
                });
                setTimeout(() => {
                    localStorage.setItem('token', data.token);
                    navigate("/");
                }, 1000);
            } else {
                toast.error(data.message || "Login failed!");
            }
        }
    }

    return (
        <>
            <Toaster />
            <div className="parent">
                <header className="header">
                    <img src="logo-list.png" alt="logo" className="logo-desk" style={{ width: '211.5px', height: '40.5px' }} />
                    <img src="logo2.png" alt="logo" className="logo-mob" style={{ width: '51.4px', height: '45px' }} />

                    <div className="kanan-sign">
                        <button className="button-sign" onClick={() => { navigate("/login") }}>
                            <h3>
                                Login
                            </h3>
                        </button>

                        <button className="button-sign" onClick={() => { navigate("/sign-up") }}>
                            <h3>
                                Sign Up
                            </h3>
                        </button>
                    </div>
                </header>

                <div className="parent-sign-up">
                    <div className="kotak-sign-up">
                        <h1 style={{ textAlign: "center" }}>
                            Login
                        </h1>

                        <form className="parent-form-sign-up" onSubmit={handleSubmit}>
                            <div className="daerah-input">
                                <h2>
                                    Email
                                </h2>

                                {kosong.email && <h3 style={{ color: "red" }}>
                                    Email can't be empty
                                </h3>}

                                <input type="email" className="input-text title-class" name="email" placeholder='Enter your email' value={formData.email} onChange={handleChange} required />
                            </div>

                            <div className="daerah-input">
                                <h2>
                                    Password
                                </h2>

                                {kosong.password && <h3 style={{ color: "red" }}>
                                    Password can't be empty
                                </h3>}

                                <input type="password" className="input-text description-class" name="password" value={formData.password} placeholder='Enter your password' onChange={handleChange} required />
                            </div>

                            <button type="submit" className="sign-up-button">
                                <h2 className="bold">
                                    LOGIN
                                </h2>
                            </button>

                            <h3>
                                Don't have an account? <button onClick={() => { navigate('/sign-up') }} className="bg-transparent login-tulisan"> Sign Up </button>
                            </h3>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}