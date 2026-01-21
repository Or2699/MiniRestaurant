import {useState , useContext} from 'react'
import { AppContext, serverContext } from '../App';
import Menu from '../components/Menu';

const Profile = () =>{
    const {user,setUser} = useContext(AppContext);
    const server = useContext(serverContext);

    // סטייט לכל השדות שניתן לערוך
    const [name, setName] = useState(user?.name || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState(user?.password || '');
    const [birthday, setBirthday] = useState(user?.birthday ? user.birthday.split('T')[0] : '');

    // פונקציית בדיקת תקינות 
    const validateData = () => {
        if (!name) {
            alert("חובה להזין שם");
            return false;
        }

        // בדיקת סיסמה
        let hasUpper = false, hasLower = false, hasDigit = false, hasSpecial = false;
        const isLongEnough = password.length >= 8;

        for (let i = 0; i < password.length; i++) {
            const char = password[i];
            if (char >= 'A' && char <= 'Z') hasUpper = true;
            else if (char >= 'a' && char <= 'z') hasLower = true;
            else if (char >= '0' && char <= '9') hasDigit = true;
            else if ('!@#$%^&*'.includes(char)) hasSpecial = true;
        }
        if (!isLongEnough) {
            alert("הסיסמה חייבת להיות באורך של לפחות 8 תווים");
            return false;
        }

        if (!hasUpper || !hasLower || !hasDigit || !hasSpecial) {
            alert("הסיסמה חייבת להכיל: אות גדולה, קטנה, מספר ותו מיוחד");
            return false;
        }

        if (!email.includes('@')) {
            alert("אימייל לא תקין");
            return false;
        }

        if (!phone.startsWith('05')) {
            alert("טלפון חייב להתחיל ב-05");
            return false;
        }

        if (birthday) {
            const birthYear = new Date(birthday).getFullYear();
            const currentYear = new Date().getFullYear();
            if (currentYear - birthYear < 21) {
                alert("השימוש באתר מגיל 21 בלבד");
                return false;
            }
        } else {
            alert("חובה להזין תאריך לידה");
            return false;
        }

        return true; 
    };


    const handleUpdate = async () =>{
        if (validateData()) {
            try{
            const updatedDetails = {
                name,
                phone,
                email,
                password,
                birthday
            };
            const res = await server.patch(`/users/${user._id}`, updatedDetails);

                if (res.data) {
                    setUser({ //setUser({ ...user, ...updatedDetails });
                        _id: user._id,         
                        isAdmin: user.isAdmin,  
                        name: name,             
                        phone: phone,           // מעדכנים מהסטייט
                        email: email,
                        password: password,
                        birthday: birthday
                    });
                    alert("Profile updated succesfully ");
                }
            }
            catch(error){
                console.error("Update failed:", error);
                alert("error updating");
            }
        }
    }
        

    return (                                                                 //border:'2px solid black'
         <div style={{ color: 'white', padding: '20px', textAlign: 'center'}}> 
            <Menu />
            <br /><br /><br /><br />
            <h1>User Profile</h1>
            <div style={{ background: '#333', padding: '30px', borderRadius: '15px', display: 'inline-block', textAlign: 'left', minWidth: '300px' }}>
                <p><label>User ID: </label><span>{user?._id}</span></p>

                <div style={{ marginBottom: '10px' }}>
                    <label>Name: </label><br />
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <label>Email: </label><br />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <label>Phone: </label><br />
                    <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <label>Password: </label><br />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label>Birthday: </label><br />
                    <input type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} />
                </div>

                <button onClick={handleUpdate} style={{ background: 'tomato', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
                    Save Changes
                </button>
            </div>
        </div>
    )
}

export default Profile;