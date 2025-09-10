// import React, { useState } from "react";
// import { signInSchema } from "../schemas/userSchema";
// import { signInUser } from "../services/api";

// const SignInForm: React.FC = () => {
//   const [formData, setFormData] = useState({ email: "", password: "" });
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [success, setSuccess] = useState("");
//   const [errorMsg, setErrorMsg] = useState("");

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrors({});
//     setSuccess("");
//     setErrorMsg("");
//     try {
//       signInSchema.parse(formData);
//       const res = await signInUser(formData);
//       setSuccess(res.data.message);
//       setFormData({ email: "", password: "" });
//     } catch (error: any) {
//       if (error.errors) {
//         const formErrors: Record<string, string> = {};
//         for (const err of error.errors) {
//           if (err.path[0]) formErrors[err.path[0]] = err.message;
//         }
//         setErrors(formErrors);
//       } else if (error.response) {
//         setErrorMsg(error.response.data.error || "Sign in failed");
//       } else {
//         setErrorMsg("Unexpected error");
//       }
//     }
//   };

//   return (
//     <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
//       <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//         <img
//           src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
//           alt="Your Company"
//           className="mx-auto h-10 w-auto"
//         />
//         <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-white">
//           Sign in to your account
//         </h2>
//       </div>

//       <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium text-gray-100">
//               Email address
//             </label>
//             <div className="mt-2">
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 required
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Enter your email"
//                 className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
//               />
//             </div>
//             {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
//           </div>

//           <div>
//             <label htmlFor="password" className="block text-sm font-medium text-gray-100">
//               Password
//             </label>
//             <div className="mt-2">
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 required
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Enter your password"
//                 className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
//               />
//             </div>
//             {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
//           </div>

//           <div>
//             <button
//               type="submit"
//               className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
//             >
//               Sign in
//             </button>
//           </div>
//         </form>

//         {errorMsg && <p className="mt-6 text-center text-sm text-red-600">{errorMsg}</p>}
//         {success && <p className="mt-6 text-center text-sm text-green-500">{success}</p>}

//         <p className="mt-10 text-center text-sm text-gray-400">
//           Not a member?{" "}
//           <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
//             Start a 14 day free trial
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SignInForm;


import React, { useState } from "react";
import { signInSchema } from "../schemas/userSchema";
import { signInUser } from "../services/api";

const SignInForm: React.FC = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");
    setErrorMsg("");
    try {
      signInSchema.parse(formData);
      const res = await signInUser(formData);
      setSuccess(res.data.message);
      setFormData({ email: "", password: "" });
    } catch (error: any) {
      if (error.errors) {
        const formErrors: Record<string, string> = {};
        for (const err of error.errors) {
          if (err.path[0]) formErrors[err.path[0]] = err.message;
        }
        setErrors(formErrors);
      } else if (error.response) {
        setErrorMsg(error.response.data.error || "Sign in failed");
      } else {
        setErrorMsg("Unexpected error");
      }
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm flex flex-col justify-center items-center">
        <img
          src="/profile.png"
          alt="Your Company"
          className="h-[100px] w-[100px]"
        />
        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-white">
          Sign in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-100">
              Email address
            </label>
            <div className="mt-2">
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
                required
              />
            </div>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-100">
              Password
            </label>
            <div className="mt-2">
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
                required
              />
            </div>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              Sign in
            </button>
          </div>
        </form>

        {errorMsg && <p className="mt-6 text-center text-sm text-red-600">{errorMsg}</p>}
        {success && <p className="mt-6 text-center text-sm text-green-500">{success}</p>}

        
      </div>
    </div>
  );
};

export default SignInForm;

