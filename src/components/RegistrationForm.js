import React,{ useState } from "react";
export default function RegistrationForm()
{
    const[form,setForm]=useState({name:"",email:""})
    function handleChange(e){
        const{name,value}=e.target;
        setForm({...form,[name]:value});
    }
    function handleSubmit(e){
        e.preventDefault();
        alert(`name:${form.name}\nemail:${form.email}`);
    }
    return(
        <div style={{padding:20}}>
            <h2>Registration form</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    name:{" "};
                    <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="enter your name:"
                    required
                    />
                </label>
                <br /><br />
                <label>
                    email:{" "};
                    <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="enter your email:"
                    required
                    />
                </label>
                <br></br>
                <button type="submit">submit</button>
            </form>
        </div>
    );
}