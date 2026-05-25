import { NavLink } from 'react-router-dom';
import styles from './dashboard.module.css'
import { useOutletContext,useParams,useNavigate } from "react-router-dom";
import { useState,useEffect } from 'react';
import GaugeComponent from 'react-gauge-component';

function content(){
    const [hasAlerted, setHasAlerted] = useState(false);
    const [shouldAnimate, setShouldAnimate] = useState(false);
    const { id } = useParams()
    const user =useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        // Small timeout to ensure the DOM is ready for the animation
        const timer = setTimeout(() => setShouldAnimate(true), 100);
        return () => clearTimeout(timer);
    }, []);

    if (!user || user.length === 0) {
        return <p>Loading dashboard data...</p>;
    }
    const unhandledFrauds = (user[0].history?.filter(d => d.fraud === 1 && d.is_handled === 0)).length;
    if (unhandledFrauds > 0 && !hasAlerted) {
    alert(`Attention! There are ${unhandledFrauds} suspicious transactions.`);
    setHasAlerted(true); // Prevents the alert from looping forever
}

    function handleapprove(data){
        fetch(`http://localhost:3000/api/approve/${id}`,{
            method:'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ send_id:data.from,amount:data.amount,time:data.time})
        }).then(respose=>{navigate(0)})
        .catch(error => console.error('There was an error!', error));
    }
    function handleflag(data){
        fetch(`http://localhost:3000/api/flag_user/${id}`,{
            method:'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ send_id:data.from,amount:data.amount,time:data.time})
        }).then(respose=>{navigate(0)})
        .catch(error => console.error('There was an error!', error));
    }

    return(
        <div className={`${styles.maindiv} ${styles.block} ${shouldAnimate ? styles['animate-now'] : ''}`}>
            {unhandledFrauds > 0 && (
            <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '10px', borderRadius: '4px', marginBottom: '20px', border: '1px solid #f87171' }}>
                ⚠️ <strong>Warning:</strong> You have {unhandledFrauds} unhandled suspicious transactions!
            </div>
        )}
            <p className={styles.greet}>Welcome <span style={{ color: 'blue' }}>{user[0].user_id}</span>!</p>
            <p >Access & manage your account and transactions efficiently</p>
            <div className={styles.maindiv}>
                <div className={styles.baldiv}>
                    <p className={styles.fontshead}>Balance</p>
                    <p className={styles.fonts}>₹ {user[0].bal}</p>
                </div>
                <div className={styles.recentdiv}>
                    <p className={styles.fontshead}>Recent transaction</p>
                    <NavLink  key={'History'} to={`/home/${id}/history`} className={styles.viewbtn} > View all </NavLink>
                </div>
                <div className={styles.preddiv}>
                    <p className={styles.fontshead}>Predicted Frauds</p>
                    { unhandledFrauds >0 ?(
                    user[0].history.filter(d => d.fraud == 1).map((data)=>(data.is_handled ==0 &&
                        <div className={styles.maincard}>
                        <div className={styles.fraudcard}>
                            <div>
                            <p className={styles.fraudp}>Sender ID : {data.from}</p>
                            <p className={styles.fraudp}>Amount : {data.amount}</p>
                            <p className={styles.fraudp}>Date : {data.date}</p>
                            <p className={styles.fraudp}>Time : {data.time}</p>
                            <p className={styles.fraudp}>Fraud Probability : {data.prob*100}%</p>
                            </div>
                            <div>
                            <div className="disitem" style={{ textAlign: 'center', width: '300px',margin:'10px' }}>
                            <p>Fraud Probability</p>
                            <GaugeComponent
                                value={data.prob * 100}
                                type="semicircle"
                                arc={{
                                    colorArray: ['#5BE12C', '#F5CD19', '#EA4228'],
                                    subArcs: [{limit: 30}, {limit: 70}, {}],
                                    padding: 0.02,
                                    width: 0.3
                                }}
                                pointer={{ 
                                    type: "blob", 
                                    animationDuration: 3000,
                                    animationDelay: 500
                                }}
                                />
                                <br></br>
                            <p style={{ fontWeight: 'bold', color: '#ffffff' }}>
                                Risk Percentage: {(data.prob * 100).toFixed(2)}%
                            </p>
                            </div>
                            </div>
                        </div >
                        <div className={styles.fraudbtn}>
                        <button className={styles.btn1} onClick={()=>handleflag(data)}>Flag Transaction</button>
                        <button className={styles.btn2} onClick={()=>handleapprove(data)}>Approve</button>
                        </div>
                        </div>
                ))):(<p className={styles.fonts}>No Fraudes Found</p>)}
                </div>
            </div>
        </div>
    )
}

export default content;