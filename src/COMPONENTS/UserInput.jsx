import { useState } from "react";

const UserInput = ()=> {
    const [userInput, setUserInput] = useState({
        initialInvestment: 2000,
        annualInvestment: 2,
        expectedReturn:0,
        duration:45
    })

    function handleSelectChange (inputIdentifier, newValue) {
        setUserInput(prevUserInput => {
            return{
                ...prevUserInput,
                [inputIdentifier]: newValue
            }
        })
    }

    
    return(
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label>Initial Investment</label>
                    <input 
                        type="number"
                        required
                        value={userInput.initialInvestment}
                        onChange={(event) => handleSelectChange("initialInvestment", event.target.value)}
                        />
                </p>
                <p>
                    <label>Annual Investment</label>
                    <input 
                        type="number" 
                        required
                        value={userInput.annualInvestment}
                        onChange={(event) => handleSelectChange("annualInvestment", event.target.value)}
                        />
                </p>
                <p>
                    <label>Expected Return</label>
                    <input 
                        type="number" 
                        required
                        value={userInput.expectedReturn}
                        onChange={(event) => handleSelectChange("expectedReturn", event.target.value)}
                        />
                </p>
                <p>
                    <label>Duration</label>
                    <input 
                        type="number"  
                        required
                        value={userInput.duration}
                        onChange={(event) => handleSelectChange("duration", event.target.value)}
                        />
                </p>
            </div>
        </section>
    )
}


export default UserInput;