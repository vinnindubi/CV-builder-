import { useState } from "react";

function PracticalExperience(){
const [practical,setPractical] = useState({
    companyName:'',
    position:'',
    responsibilities:''
});
const[isEditing,setIsEditing] = useState(true);
const handleChange=(e)=>{
    setPractical({...practical,[e.target.name]:e.target.value})
}
const handleSubmit =()=>{
    if(!practical.companyName || !practical.position||!practical.responsibilities){
       return alert("Please fill out the fields before submitting");
        
    }
    setIsEditing(false);
}
if(!isEditing){
return(
    <section>
        <h2>Practical Experience</h2>
        <p><strong>Company Name:</strong> {practical.companyName}</p>
        <p><strong>Position:</strong> {practical.position}</p>
        <p><strong>Responsibilities:</strong> {practical.responsibilities}</p>
        <button onClick={() => setIsEditing(true)}>Edit</button>
    </section>
);
}
return(
    <section>
      <h2>Edit Practical Experience</h2>
      <div>
        <label>Company Name:</label>
        {/* We tie the input's value directly to React state */}
        <input 
          type="text" 
          name="companyName" 
          value={practical.companyName} 
          onChange={handleChange} 
        />
      </div>

      <div>
        <label>Position:</label>
       
        <input 
          type="text" 
          name="position" 
          value={practical.position} 
          onChange={handleChange} 
        />
      </div>
      <div>
        <label>Responsibilities:</label>
       
        <input 
          type="text" 
          name="responsibilities" 
          value={practical.responsibilities} 
          onChange={handleChange} 
        />
      </div>

      <button onClick={handleSubmit}>Submit</button>
    </section>
);

}
export default PracticalExperience;