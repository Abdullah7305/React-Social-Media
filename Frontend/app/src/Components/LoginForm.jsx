import { memo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { signinRequest } from '../Services/auth.services';
import { saveUserToLocalStorage } from '../utils/auth';
import { useAuth } from '../context/auth.context';

const LoginForm = () => {
    const { login } = useAuth();
    const [formData, setFormData] = useState({});
    const [darkMode, setDarkMode] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm();

    // for api calling here we will invoke the function from the services 
    const submitForm = async (data) => {
        try {
            const responseData = await signinRequest(data);

            const { result, response } = responseData;
            if (response && response.status >= 200 && response.status < 300) {
                console.log("Success:", result);
                saveUserToLocalStorage(result);
                login(result.user);
                navigate("/", { replace: true });
            } else {
                console.error("Login failed:", result);
            }
        } catch (error) {
            console.error("Critical error in submitForm:", error);
        }
    }
    const emailRegex = /^\S+@\S+\.\S+$/
    const usernameRegex = /^(?=.*\d)[a-zA-Z0-9_]+$/
    const passwordRegex = /^(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/

    return (
        <div >

            <div className={`min-h-screen flex items-center justify-center bg-gray-100 ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
                <div className={`w-full max-w-md p-6 rounded-xl shadow-md ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
                    }`}>

                    <h2 className={`text-2xl font-semibold text-center mb-6 ${darkMode ? 'text-white' : 'text-black'
                        }`}>
                        Login Account
                    </h2>
                    <button
                        type="button"
                        onClick={() => setDarkMode(!darkMode)}
                        className="cursor-pointer  rounded-full transition "
                    >
                        Toggle Theme
                    </button>
                    <form onSubmit={handleSubmit(submitForm)}>
                        <input
                            type="email"
                            placeholder="Enter your Email"
                            {
                            ...register('email', {
                                required: 'Email is required',

                                pattern: {
                                    value: emailRegex,
                                    message: 'Must be valid email address'
                                }
                            })
                            }
                            className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                }`}
                        />
                        {errors.email?.message && <span className="text-sm text-red-500 mt-1">{errors.email.message}</span>}

                        <div className='relative'>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your Password"
                                {
                                ...register('password', {
                                    required: 'Password is required',

                                    pattern: {
                                        value: passwordRegex,
                                        message: "Min 8 chars, include 1 number & 1 special character"
                                    }
                                })
                                }
                                className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                    ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                    : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                    }`}
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                                {showPassword ? (
                                    <EyeOff onClick={() => setShowPassword(false)} />
                                ) : (
                                    <Eye onClick={() => setShowPassword(true)} />
                                )}
                            </div>

                        </div>


                        {errors.password?.message && <span className="text-sm text-red-500 mt-1">{errors.password.message}</span>}


                        <button
                            type='submit'
                            className="w-full my-3 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Logging' : ' Login'}
                        </button>
                        <p>Not Registered? <b><Link to={'/signup'}>Create Account</Link></b></p>
                    </form>

                </div>
            </div>

        </div>
    )
};

export default memo(LoginForm);