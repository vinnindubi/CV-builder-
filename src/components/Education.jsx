import { useState } from "react";

function Education(){
    const [education, setEducation]= useState({
        schoolName:"",
        course:"",
        enrollDate:""
    });
    const [isEditing,setIsEditing]= useState(true);
    const handleChange=(e)=>{
        setEducation({...education,[e.target.name]:e.target.value})
    }
    const handleSubmit=()=>{
        if(!education.schoolName || !education.course ||!education.enrollDate){
            return alert("Please fill the required field");
        }
        setIsEditing(false);
    }
    if(!isEditing){
        return(
            <section>
                <h2>Education Information</h2>
                <p><strong>School Name:</strong> {education.schoolName}</p>
                <p><strong>Course:</strong> {education.course}</p>
                <p><strong>enrollDate:</strong> {education.enrollDate}</p>
                <button onClick={() => setIsEditing(true)}>Edit</button>
            </section>
        );
    }    
    return (
        <section>
      <h2>Edit Education Information</h2>
      <div>
        <label>School Name:</label>
        {/* We tie the input's value directly to React state */}
        <input 
          type="text" 
          name="schoolName" 
          value={education.schoolName} 
          onChange={handleChange} 
        />
      </div>

      <div>
        <label>Course:</label>
       
        <input 
          type="text" 
          name="course" 
          value={education.course} 
          onChange={handleChange} 
        />
      </div>
      <div>
        <label>Enrollment date:</label>
       
        <input 
          type="Date" 
          name="enrollDate" 
          value={education.enrollDate} 
          onChange={handleChange} 
        />
      </div>

      <button onClick={handleSubmit}>Submit</button>
    </section>
    );
}
export default Education;
