import  {useState} from 'react';
function GeneralInfo(){
    const[info, setInfo] =useState({
        name:'',
        email:'',
        phone:''
    });
    const [isEditing,setIsEditing] = useState(true);

    const handleChange =(e)=>{
        setInfo({...info,[e.target.name]:e.target.value})
    }
    const handleSubmit=()=>{
        if(info.name || !info.email||!info.phone){
            return alert("please fill required fields");
        }
        setIsEditing(true);
    }
    if(!isEditing){
        return(
            <section>
                <h2>General Information</h2>
                <p><strong>Name:</strong> {info.name}</p>
                <p><strong>Email:</strong> {info.email}</p>
                <p><strong>Phone:</strong> {info.phone}</p>
                <button onClick={() => setIsEditing(true)}>Edit</button>
            </section>
        )
    }
    return(
        <section>
      <h2>Edit General Information</h2>
      <div>
        <label>Name:</label>
        {/* We tie the input's value directly to React state */}
        <input 
          type="text" 
          name="name" 
          value={info.name} 
          onChange={handleChange} 
        />
      </div>

      <div>
        <label>Email:</label>
       
        <input 
          type="text" 
          name="email" 
          value={info.email} 
          onChange={handleChange} 
        />
      </div>
      <div>
        <label>Phone Number:</label>
       
        <input 
          type="number" 
          name="phone" 
          value={info.phone} 
          onChange={handleChange} 
        />
      </div>

      <button onClick={handleSubmit}>Submit</button>
    </section>
    );
}
export default GeneralInfo;