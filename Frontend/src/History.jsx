import styles from "./History.module.css";
import { useOutletContext } from "react-router-dom";
import { useState,useEffect } from 'react';


function content(){
    const [shouldAnimate, setShouldAnimate] = useState(false);
    useEffect(() => {
        // Small timeout to ensure the DOM is ready for the animation
        const timer = setTimeout(() => setShouldAnimate(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const data= useOutletContext();
    if (!data || (Array.isArray(data) && data.length === 0)) {
        return <p>Loading transaction history...</p>;
    }

    const getTypeClass = (type) => {
    switch (type) {
        case 'Success': return styles.success;
        case 'Pending': return styles.pending;
        case 'Blocked': return styles.blocked;
        case 'Failed': return styles.failed;
        default: return '';
    }
    };

    return(
        <div className={`${styles.maindiv} ${styles.block} ${shouldAnimate ? styles['animate-now'] : ''}`}>
            <h2>Transaction History</h2>
            <p>See your bank details and transactios</p>
            <br></br>
            <div className={styles.dela}>
                <h3>Your Account</h3>
                <p className={styles.font}>ID : {data[0].user_id}</p>
                <p>Balance : ₹{data[0].bal}</p>
            </div>
            <div className={styles.header}>
                <p className={styles.col}>From/To</p>
                <p className={styles.col}>Transaction</p>
                <p className={styles.col}>Amount</p>
                <p className={styles.col}>Status</p>
                <p className={styles.col}>Date</p>
                <p className={styles.col}>Time</p>
                <p className={styles.col}>Balance</p>
            </div>
            
            {data[0].history?.map((data)=>(<div className={`${styles.vals} ${getTypeClass(data.status)}`}>
                <p className={styles.col}>{data.from}</p>
                <p className={styles.col}>{data.type}</p>
                <p className={styles.col}>{data.amount}</p>
                <p className={styles.col}>{data.status}</p>
                <p className={styles.col}>{data.date}</p>
                <p className={styles.col}>{data.time}</p>
                <p className={styles.col}>{data.bal}</p>
            </div>))}
        </div>
    )
}
export default content;