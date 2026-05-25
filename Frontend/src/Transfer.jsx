import styles from "./Transfer.module.css";
import { useOutletContext,useParams } from "react-router-dom";
import { useState,useEffect } from 'react';



function content(){
    const [isblocked,setIsblocked]=useState(false)
    const [shouldAnimate, setShouldAnimate] = useState(false);
    const { id } = useParams()
    const [note,setNote]=useState('');
    const [recid,setRecid]=useState('');
    const [amt,setAmt]=useState('');
    const user=useOutletContext();

    useEffect(() => {
    if (id) {
    fetch(`http://localhost:3000/api/ip/${id}`)
        .then(res => res.json())
        .then(data => {
            if (data > 5) setIsblocked(true);
            console.log(isblocked)
        })
        .catch(err => console.error(err));
    }
    // Small timeout to ensure the DOM is ready for the animation
    const timer = setTimeout(() => setShouldAnimate(true), 100);
    return () => clearTimeout(timer);
    }, []);


    if (!user || user.length === 0) {
        return <div className={styles.loading}>Loading account history...</div>;
    }
    function handelenote(event){
        setNote(event.target.value)
    }
    function handelerecid(event){
        setRecid(event.target.value)
    }
    function handeleamt(event){
        setAmt(event.target.value)
    }

    function postdata(note,recid,amt){

        fetch(`http://localhost:3000/api/transfer/${id}`,{
            method:'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({receiver_id:recid,amount:amt,type:note})
        }).then(response => { 
            if (response.ok) {
                window.location.reload();  
            }
    })
        .catch(error => console.error('There was an error!', error));
    }

    const ip=(id)=>{
    fetch(`http://localhost:3000/api/ip/${id}`)
    .then(response => {
            return response.json();
        })
        .then(data=>{console.log(data);
          if(data>8){
            setIsblocked(true)
          }
        })
        .catch(error => console.error('There was an error!', error));
  }    


    function handleclick (){
        if ( note == ''){
            const nesnote='Transfer'
            setNote('Transfer')
            console.log(nesnote,recid,amt)
            postdata(nesnote,recid,amt)
        }
        else{
            console.log(note,recid,amt)
            postdata(note,recid,amt)
        }
        setRecid(''),setAmt(''),setNote('')
    }
    return(
        <>
        {isblocked && (
                <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '10px', borderRadius: '4px', marginBottom: '20px', border: '1px solid #f87171' }}>
                    ⚠️ <strong>Warning:</strong> Your account is restricted due to suspicious activity!
                </div>
            )}
        {!isblocked &&
        <div className={`${styles.maindiv} ${styles.block} ${shouldAnimate ? styles['animate-now'] : ''}`}>
            <h2>Payment Transfer</h2>
            <p>Please provide any specific details or notes related to the payment transfer</p>
            <br></br>
            <h4>Transfer details</h4>
            <p>Enter your transfer details</p>
            <div className={styles.maindiv}>
                <div>
                <h5>Selected Source Bank</h5>
                <p>The bank account you want to transfer funds from</p>
                </div>
                <div>
                    <h4>{user[0].user_id}</h4>
                </div>
            </div>
            <div className={styles.maindiv}>
                <div>
                <h5>Transfer Note (Optional)</h5>
                <p>Please provide any additional information or instruction elated to the transfer</p>
                </div>
                <div>
                    <input className={styles.note} onChange={handelenote} value={note} placeholder="Write a short note here"></input>
                </div>
            </div>
            <br></br>
            <br></br>
            <h4>Bank account details</h4>
            <p>Enter the bank account details of the recipient</p>
            <div className={styles.maindiv}>
                <div>
                <h5>Recipient's Bank ID</h5>
                </div>
                <div>
                    <input className={styles.receiver} onChange={handelerecid} value={recid} placeholder="ex: CXXXXXXX3"></input>
                </div>
            </div>
            <div className={styles.maindiv}>
                <div>
                <h5>Amount</h5>
                </div>
                <div>
                        <input className={styles.receiver} type="number" onChange={handeleamt} value={amt} placeholder="ex: 500"></input>
                 </div>
            </div>
            <button className={styles.btn} onClick={handleclick}>Transfer</button>
        </div>}
        </>
    )
}

export default content;