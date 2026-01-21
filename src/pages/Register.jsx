import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { serverContext } from '../App';
import '../design/Register.css'; 

const Register = () => {
    const navigate = useNavigate();
    const server = useContext(serverContext);

    const [userData, setUserData] = useState({
        _id: '',
        name: '',
        password: '',
        email: '',
        phone: '',
        birthday: ''
    });

    const [errors, setErrors] = useState({});

    //בדיקות תקינות על השדות 
    const validateData = () => {
        let newErrors = {};
        let isValid = true;

        for(let i=0; i<userData._id.length; i++){
            if(userData._id[i] < '0' || userData._id[i] > '9'){
                newErrors._id = true;
                isValid = false;
                alert("ת.ז חייבת להכיל רק ספרות");
                break;
            }
        }
       
        if (!userData.name) {
            newErrors.name = true;
            isValid = false;
        }

        let hasUpper = false;
        let hasLower = false;
        let hasDigit = false;
        let hasSpecial = false;
        const isLongEnough = userData.password.length >= 8;

        for(let i=0; i<userData.password.length; i++){
            const char = userData.password[i];
            if(char >= 'A' && char <= 'Z') hasUpper = true;
            else if(char >= 'a' && char <= 'z') hasLower = true;
            else if(char >= '0' && char <= '9') hasDigit = true;
            else if('!@#$%^&*'.includes(char)) hasSpecial = true;
        }

        if(!isLongEnough) {
            newErrors.password = true;
            isValid = false;
            alert("הסיסמה חייבת להיות באורך של לפחות 8 תווים");
        }

        if (!hasUpper || !hasLower || !hasDigit || !hasSpecial) {
            newErrors.password = true;
            isValid = false;
            alert("הסיסמה חייבת להכיל לפחות: אות גדולה, אות קטנה, מספר ותו מיוחד");
        }

        if (!userData.email.includes('@')) {
            newErrors.email = true;
            isValid = false;
            alert("כתובת אימייל חייבת להכיל @");
        }

        if (!userData.phone.startsWith('05')) {
            newErrors.phone = true;
            isValid = false;
            alert("טלפון חייב להתחיל ב-05");
        }

        if (userData.birthday) {
            const birthYear = new Date(userData.birthday).getFullYear();
            const currentYear = new Date().getFullYear();
            if (currentYear - birthYear < 21) {
                newErrors.birthday = true; //כמו מילון אם אין את השדה מוסיף אותו 
                isValid = false;
                alert("ההרשמה מגיל 21 בלבד");
            }
        } else {
            newErrors.birthday = true;
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async () => {
        if (validateData()) {
            try {
                await server.post('/users/register', userData);
                alert("Register successfully!");
                navigate('/'); 
                console.log("User registered:", userData);
            } catch (error) {
                alert("already have this user or mail");
            }
        }
    };

    return (
        <div>
            <div className="register-box">
                <h2>Create Account</h2>
                <p>Join us to order delicious food!</p>
                <input
                    className={errors._id ? "register-input input-error" : "register-input"}
                    placeholder="ID Number"
                    value={userData._id}
                    onChange={(e) => {
                        setUserData({ ...userData, _id: e.target.value }); // מעדכן רק את _id
                        setErrors({ ...errors, _id: false }); // מנקה שגיאה של _id
                    }}
                />

                <input
                    className={errors.name ? "register-input input-error" : "register-input"}
                    placeholder="Full Name"
                    value={userData.name}
                    onChange={(e) => {
                        setUserData({ ...userData, name: e.target.value }); 
                        setErrors({ ...errors, name: false });
                    }}
                />

                <input
                    type="password"
                    className={errors.password ? "register-input input-error" : "register-input"}
                    placeholder="Password (A,a,1,!)"
                    value={userData.password}
                    onChange={(e) => {
                        setUserData({ ...userData, password: e.target.value }); 
                        setErrors({ ...errors, password: false });
                    }}
                />

                <input
                    type="email"
                    className={errors.email ? "register-input input-error" : "register-input"}
                    placeholder="Email"
                    value={userData.email}
                    onChange={(e) => {
                        setUserData({ ...userData, email: e.target.value }); 
                        setErrors({ ...errors, email: false });
                    }}
                />

                <input
                    className={errors.phone ? "register-input input-error" : "register-input"}
                    placeholder="Phone (05...)"
                    value={userData.phone}
                    onChange={(e) => {
                        setUserData({ ...userData, phone: e.target.value });
                        setErrors({ ...errors, phone: false });
                    }}
                />

                <div style={{textAlign:'left', fontSize:'12px', marginBottom:'5px', color:'#666'}}>Birthday:</div>
                <input
                    type="date"
                    className={errors.birthday ? "register-input input-error" : "register-input"}
                    value={userData.birthday}
                    onChange={(e) => {
                        setUserData({ ...userData, birthday: e.target.value });
                        setErrors({ ...errors, birthday: false });
                    }}
                />

                <button className="register-submit-btn" onClick={handleSubmit}>Register</button>

                <div style={{marginTop: '15px'}}>
                    <span>Already have an account? </span>
                    <button className="back-to-login-btn" onClick={() => navigate('/')}>Login here</button>
                </div>
            </div>
        </div>
    );
};

export default Register;