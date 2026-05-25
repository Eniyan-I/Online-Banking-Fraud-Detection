import { NavLink,useParams } from "react-router-dom";
import styles from "./Sidebar.module.css";
import { useState } from "react";

function Sidebar() {
    const [activeTab, setActiveTab] = useState("Dashboard");
    const menuItems = ["Dashboard", "Transfer", "History", "Settings"];
    const {id} =useParams()

  return (
    <nav className={styles.sidebar}>
      <div className={styles.logo}>
        <span>ONLINE BANKING</span>
      </div>
      <NavLink key={'Dashboard'} to={`/home/${id}/dashboard`} type="button"  className={`${styles.navbtn} ${activeTab === 'Dashboard' ? styles.active : ""}`}
          onClick={() => setActiveTab('Dashboard')}><i className={`bi bi-house ${styles.icon}`}></i> Dashboard </NavLink>
      <NavLink key={'Transfer'} type="button" to={`/home/${id}/transfer`} className={`${styles.navbtn} ${activeTab === 'Transfer' ? styles.active : ""}`}
          onClick={() => setActiveTab('Transfer')}><i className={`bi bi-cash ${styles.icon}`} ></i> Transfer </NavLink>
      <NavLink key={'History'} type="button" to={`/home/${id}/history`} className={`${styles.navbtn} ${activeTab === 'History' ? styles.active : ""}`}
          onClick={() => setActiveTab('History')}><i className={`bi bi-clock-history ${styles.icon}`}></i> Transaction History </NavLink>
      <NavLink key={'Settings'} type="button" to='/home/settings' className={`${styles.navbtn} ${activeTab === 'Settings' ? styles.active : ""}`}
          onClick={() => setActiveTab('Settings')}><i className={`bi bi-gear ${styles.icon}`}></i> Settings </NavLink>

      <div className={styles.logoutSection}>
        <NavLink  key={'Logout'} to='/' type="button" className={styles.logoutBtn}>
           Logout
        </NavLink>
      </div>
    </nav>
  );
}

export default Sidebar;