import { useState , useEffect} from "react";
import styles from './Login.module.css'
import { useNavigate } from "react-router-dom";


function Contents(){
    const [id,setId]=useState('');
    const [password,setPassword]=useState('');
    const navigate = useNavigate();
    const [incorrect,setIncorrect]=useState(false);

    function handleChangeUserId(event){
        setId(event.target.value);
    }
    function handleChangePassword(event){
        setPassword(event.target.value);
    }
    const HandleLogin=async (e)=>{
        if (e) e.preventDefault();
        try {
        const response = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: id, password: password })
        });
        
        const data = await response.json();
        console.log(data);

        if (data === 'Success') {
           navigate(`/home/${id}`);
        }
        else{
            setIncorrect(true)
        }
    } catch (error) {
        console.error('There was an error!', error);
    }}
      

    return(
            <div className={styles.container}>
                <div className={styles.maindiv}>
                    <h1 className={styles.titlemain}>Online Banking</h1>
                    <p className={styles.desc}>An App To Check And Protect your bank Account</p>
                    <p className={styles.title}>Login</p>
                    <p className={styles.desc}>User ID</p>
                    <input className={styles.inputfield} placeholder="Enter your User ID " value={id} required onChange={handleChangeUserId} ></input>
                    <p className={styles.desc}>Password</p>
                    <input className={styles.inputfield}placeholder="Enter your password"  value={password} onChange={handleChangePassword} type="password"></input>
                    <button className={styles.addbutton}onClick={HandleLogin}>LOGIN</button>
                    <>
                    {incorrect&&
                    <p className={styles.failed}>incorrect username or password</p>
                    }
                    </>
                </div>
            </div>
            )
}

export default Contents;