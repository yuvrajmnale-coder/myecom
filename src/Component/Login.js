// import { useForm } from "react-hook-form";
// import "./Login.css";

// function Login() {
//   const { register, handleSubmit, formState: { errors }, reset } = useForm({
//     defaultValues: {
//       country: "USA"
//     }
//   });

//   const onSubmitHandler = (data) => {
//     console.log("Form Data:", data);
//     // You can send data to server here
//     reset();
//   };

//   return (
//     <div className="login-container">
//       <div className="form-wrapper">
//         <h2>Registration Form</h2>
//         <form onSubmit={handleSubmit(onSubmitHandler)} className="form">
          
//           {/* Username */}
//           <div className="form-group">
//             <label htmlFor="username">Username:</label>
//             <input 
//               type="text"
//               id="username"
//               placeholder="Enter username"
//               {...register("username", { 
//                 required: "Username is required",
//                 minLength: { value: 3, message: "Username must be at least 3 characters" }
//               })}
//             />
//             {errors.username && <span className="error">{errors.username.message}</span>}
//           </div>

//           {/* Email */}
//           <div className="form-group">
//             <label htmlFor="email">Email:</label>
//             <input 
//               type="email"
//               id="email"
//               placeholder="Enter email"
//               {...register("email", { 
//                 required: "Email is required",
//                 pattern: { 
//                   value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//                   message: "Invalid email address"
//                 }
//               })}
//             />
//             {errors.email && <span className="error">{errors.email.message}</span>}
//           </div>

//           {/* Password */}
//           <div className="form-group">
//             <label htmlFor="password">Password:</label>
//             <input 
//               type="password"
//               id="password"
//               placeholder="Enter password"
//               {...register("password", { 
//                 required: "Password is required",
//                 minLength: { value: 6, message: "Password must be at least 6 characters" }
//               })}
//             />
//             {errors.password && <span className="error">{errors.password.message}</span>}
//           </div>

//           {/* Age */}
//           <div className="form-group">
//             <label htmlFor="age">Age:</label>
//             <input 
//               type="number"
//               id="age"
//               placeholder="Enter age"
//               {...register("age", { 
//                 min: { value: 18, message: "Age must be at least 18" },
//                 max: { value: 100, message: "Please enter a valid age" }
//               })}
//             />
//             {errors.age && <span className="error">{errors.age.message}</span>}
//           </div>

//           {/* Phone */}
//           <div className="form-group">
//             <label htmlFor="phone">Phone:</label>
//             <input 
//               type="tel"
//               id="phone"
//               placeholder="Enter phone number"
//               {...register("phone", { 
//                 pattern: { 
//                   value: /^\d{10}$/,
//                   message: "Phone number must be 10 digits"
//                 }
//               })}
//             />
//             {errors.phone && <span className="error">{errors.phone.message}</span>}
//           </div>

//           {/* Address */}
//           <div className="form-group">
//             <label htmlFor="address">Address:</label>
//             <textarea
//               id="address"
//               placeholder="Enter address"
//               rows="3"
//               {...register("address", { 
//                 required: "Address is required"
//               })}
//             />
//             {errors.address && <span className="error">{errors.address.message}</span>}
//           </div>

//           {/* Country */}
//           <div className="form-group">
//             <label htmlFor="country">Country:</label>
//             <select id="country" {...register("country")}>
//               <option value="USA">USA</option>
//               <option value="UK">UK</option>
//               <option value="INDIA">INDIA</option>
//               <option value="JAPAN">JAPAN</option>
//             </select>
//           </div>

//           {/* Submit Button */}
//           <button type="submit" className="submit-btn">Submit</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;