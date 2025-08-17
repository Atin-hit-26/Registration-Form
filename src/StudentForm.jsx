import React from 'react'
import {useFormik} from "formik";
import {signUpSchema} from "./schemas";
import { toast } from 'react-toastify';


const initialValues={
  name:"",
  age:"",
  email:"",
  course:"",
}

function StudentForm() {
 const {values,errors,touched, handleBlur,handleChange,handleSubmit}=useFormik({
    initialValues:initialValues,
    validationSchema:signUpSchema,

    onSubmit:(values,action)=>{
      console.log(values);
      toast("Registration succesfull!");
      action.resetForm();
    }


  })
 


  return (

     <div className="max-w-xl  mx-auto mt-20 p-6 bg-white rounded-xl shadow-2xl">   
      <h2 className="text-2xl font-semibold text-center text-blue-500 mb-6">
        Student Registration
      </h2>
      <form action="" onSubmit={handleSubmit} className='space-y-4'>
       {/* for Name */}
      <div>
         <label htmlFor="name" className="block text-sm text-blue-500 font-medium mb-1">Name</label>
          <input
            type="text"
            autoComplete="off"
            name="name"
            placeholder="Name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}  
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500"
          />
         {errors.name && touched.name ? 
         (<small className='text-red-600'>{errors.name}</small>):null}

        </div>


          {/* for age */}
          <div>

            <label htmlFor="age" className="block text-sm text-blue-500 font-medium mb-1">Age</label>

           <input
            type="number"
            autoComplete="off"
            name="age"
            placeholder="Age"
            value={values.age}
            onChange={handleChange}
            onBlur={handleBlur}  
           
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500"
          />

          {errors.age && touched.age ? 
          (<small className='text-red-600'>{errors.age}</small>):null}


          </div>

          {/* for email */}
          <div>
           <label htmlFor="email" className="block text-sm text-blue-500 font-medium mb-1">Email</label>

           <input
            type="email"
            autoComplete="off"
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}  
           
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500"
          />
          {errors.email && touched.email ? 
          (<small className='text-red-600'>{errors.email}</small>):null}

          </div>

          {/* for course */}
          <div>
          <label htmlFor="course" className="block text-sm text-blue-500 font-medium mb-1">Course</label>
          <select
          // autoComplete="off"
           name="course"
           value={values.course}
           onChange={handleChange}
           onBlur={handleBlur} 


           className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500"
           >
            <option value="">Select Course</option>
             <option value="Bachelor of Technology">Bachelor of Technology</option>
              <option value="MBA-Sales Management">MBA-Sales Management </option>
               <option value="Bachelor of Commerce">Bachelor of Commerce</option>
           </select>

            {errors.course && touched.course ? 
            (<small className='text-red-600'>{errors.course}</small>):null}

           </div>

           {/* button */}
           <div>
             <button
             type="submit"
              className="w-full bg-blue-600 text-white py-2 mt-6 rounded hover:bg-blue-700 transition"
             >
              submit

            </button>
            </div>
            
    
      </form>
      
      {/* for right-box */}
      <div >
        <img src="" alt="" />
      </div>





      </div>

   
  )
}

export default StudentForm