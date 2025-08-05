import { useState } from "react";
import './RL.css'

const Register = () => {
    const [state, setState] = useState({
        name: "",
        email: "",
        password: ""
    })
    const onChange = (e) => {
        const { name, value } = e.target;
        setState((prev) => ({
            ...prev, [name]: value
        }))
    }
    const onSubmit = async (e) => {
        e.preventDefault();
        try {
         //   const data = await fetch("http://localhost:5000/api/register", {
         const response = await fetch("https://dummy-dashboard-backend-1.onrender.com/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(state)
            })
            if (data.ok) {
                console.log("Register Successfully");
                alert("Register Successfully")
            }
            else {
                alert("Registration Failed");
            }
            setState({
                name: "",
                email: "",
                password: ""
            })
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="container">
            <h1>Register</h1>
            <form onSubmit={onSubmit} className="form">
                <input type="text" name="name" placeholder="Enter your name" onChange={onChange} value={state.name} />
                <input type="text" name="email" placeholder="Enter your email" onChange={onChange} value={state.email} />
                <input type="text" name="password" placeholder="Enter your password" onChange={onChange}
                    value={state.password} />
                <button type="submit" className="btn">Submit</button>
            </form>
        </div>
    )
}
export default Register