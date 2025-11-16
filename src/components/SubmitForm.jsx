// import { useState } from "react"
// import axios from "axios"

function SubmitForm() {
    // const [data, setData] = useState({
    //     name: "",
    //     userPassword: "",
    //     currentDate: ""
    // })

    // const handleChange = (e) => {
    //     setData({
    //         ...data,
    //         [e.target.name]: e.target.value
    //     })
    // }

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    
    //     try {
    //         const respond = await axios.post("http://localhost:7000/list", data); 
    //         alert("Form submitted successfully!", respond.data); 
    //         setData({name: "", userPassword: "", currentDate: ""});
    //     }catch (error) {
    //         console.error("Error submitting form:", error);
    //         alert("Error submitting form", error.respond.data || error.message);
    //     }
    // }

  return (
    // <div className="text-center mt-20">
    //   <form onSubmit={handleSubmit} className="flex flex-col gap-4">
    //     <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"></label>
    //     <input onChange={handleChange} value={data.name} placeholder="Enter Your name" id="user" name="name" type="text" />
        
    //     <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"></label>
    //     <input onChange={handleChange} value={data.userPassword} placeholder="Enter Your password" id="password" name="userPassword" type="text" />
      
    //     <label htmlFor="current_date" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"></label>
    //     <input onChange={handleChange} value={data.currentDate}  id="current_date" name="currentDate" type="date" />
     
    //     <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Submit</button>
    //   </form>
    // </div>

     <div>
      <div className='grid grid-cols-3'>
      <div className='bg-red-600 min-h-[50] rounded-lg shadow-lg'></div>
      <div className='bg-orange-600 min-h-[50] rounded-lg shadow-lg'></div>
      <div className='bg-green-600 min-h-[50] rounded-lg shadow-lg'></div>
      <div className='bg-blue-600 min-h-[50] rounded-lg shadow-lg'></div>
      <div className='bg-pink-600 min-h-[50] rounded-lg shadow-lg'></div>
      <div className='bg-yellow-600 min-h-[50] rounded-lg shadow-lg'></div>
      <div className='bg-violet-600 min-h-[50] rounded-lg shadow-lg'></div>
      <div className='bg-black min-h-[50] rounded-lg shadow-lg'></div>
      <div className='border-l-indigo-100 min-h-[50] rounded-lg shadow-lg'></div>
   </div>
    </div>
    )
}

export default SubmitForm
