import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import './dummy.css'

const Dummydata = () => {
    const [data, setData] = useState({
        name: "",
        referralCode: "",
        totalDonations: ""
    })
    useEffect(() => {
        const fetchData = async () => {
            try {
                // const data = await fetch("http://localhost:5000/api/user")
                const data = await fetch("https://dummy-dashboard-backend-1.onrender.com/api/user")
                const Data = await data.json();
                console.log(Data);
                setData(Data);
            } catch (error) {
                console.log(error);
            }
        }
        fetchData();
    }, [])
    
    return (
        <div className="dashboard-container">
            <h1 className="dashboard-heading">Dashboard</h1>

            <div className="dashboard-cards">
                <div className="card">
                    <strong>Name:</strong>
                    <p>{data.name}</p>
                </div>

                <div className="card">
                    <strong>Referral Code:</strong>
                    <p>{data.referralCode}</p>
                </div>

                <div className="card">
                    <strong>Total Donations:</strong>
                    <p>{data.totalDonations}</p>
                </div>
            </div>
        </div>
    );
}
export default Dummydata;