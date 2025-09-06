import React, { useState } from 'react'

function LoginPage({onLogin}) {

    const [name , setName] = useState("");
    const [password , setPassword] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault()
        if(name === "xyz" && password === "1234"){
            onLogin(name);
        }
        else{
            alert("Login invalid");
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h1 className="">Login Form</h1>
                <input type="text" placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)} />
                <br />
                <input type="password" placeholder='Enter Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <br />
                <button type='Login'>Login</button>
            </form>
        </div>
    )
}

function Dashboard() {
    return (
        <div className="row">
            <h1>Welcome to Dashboard</h1>
        </div>
    )
}

function App(){
    const [user , setUser] = useState(null);
    const handleLogin = (data) => {
        setUser(data);
    }

    return (
        <div className="App">
            {user ? <Dashboard /> : <LoginPage onLogin={handleLogin} />}
        </div>
    )
}

export default App
