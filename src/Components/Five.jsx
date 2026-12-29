import React, {useRef} from 'react';

function Focus() {
    const nameref= useRef(null);
    const emailref= useRef(null);

    const handleClick= ()=>{ 
        alert("Entered name: "+nameref.current.value);
        alert("Entered email: "+emailref.current.value);
        nameref.current.value="";
        emailref.current.value="";
        nameref.current.focus();
        emailref.current.focus();
    };
    return(
        <div>
            <h3>Student Login</h3><br />

            <input type="text" 
            placeholder='Enter your name'
            ref={nameref}/> <br /> <br />

            <input type="email" 
            placeholder='Enter your email'
            ref={emailref}/> <br /> <br />

            <button onClick={handleClick}>Submit</button>
        </div>
    )
}

export default Focus