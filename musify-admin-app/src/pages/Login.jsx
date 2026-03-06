import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { assets } from '../assets/assets';
import { Lock, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from "react-hot-toast";

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login, isAuthenticated, loading:authLoading } = useAuth();
    const navigate = useNavigate();

    //redirect if authenticated
    useEffect(()=>{
        if(!authLoading && isAuthenticated) {
            navigate('/add-song', {replace: true})
        }
    },[authLoading, isAuthenticated, navigate]);
    if (isAuthenticated) {
        return null;
    }

    if (authLoading) {
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            toast.error(error);
            return;
        }

        setLoading(true);
        try {
            const result = await login(email, password);
            if (result.success) {
                toast.success('Admin Login successful!');
                navigate('/add-song');
            } else {
                toast.error(result.message);
                setError(result.message);
            }
        } catch (e) {
            toast.error('An unexpected error occured, please try again later.');
            setError(e.message);
        } finally {
            setLoading(false);
        }

    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full space-y-8">
                {/*Header*/}
                <div className="text-center">
                    <div className="flex items-center justify-center mb-6">
                        <div className="flex items-center justify-center mb-6">
                            <img src={assets.logo} alt="logo" className='w-16 h-16' />
                            <h1 className="ml-3 text-3xl font-bold text-white">Musify</h1>
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Admin Panel</h2>
                    <p className="text-gray-300">
                        Sign in to manage your music library
                    </p>
                </div>
                {/*login form*/}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
                    <form className='space-y-6' onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-500 border border-red-500/20 rounded-lg p-3 text-red-300 text-sm">
                                {error}
                            </div>
                        )}
                        {/*Email field*/}
                        <div className="">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400"/>
                                </div>
                                <input
                                type="text"
                                name='email'
                                id='email'
                                autoComplete='email'
                                required
                                className='block w-full pl-10 py-3 pr-3 border border-gray-600 rounded-lg bg-gray-800/50 text-white placeholder-gray-40 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200'
                                placeholder='Enter your email'
                                value={email}
                                onChange={e => setEmail(e.target.value)} />
                            </div>
                            
                        </div>
                        {/*Password field*/}
                        <div className="">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400"/>
                                </div>
                                <input
                                type="password"
                                name='password'
                                id='password'
                                autoComplete='new-password'
                                required
                                className='block w-full pl-10 pr-3 py-3 border border-gray-600 rounded-lg bg-gray-800/50 text-white placeholder-gray-40 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200'
                                placeholder='Enter your Password'
                                value={password}
                                onChange={e => setPassword(e.target.value)} />
                            </div>
                            
                        </div>

                        {/*submit button*/}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                        >
                            {loading ? (
                                <div className="flex items-center">
                                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                                    <span>Signing in...</span>
                                </div>
                            ) : (
                                'Sign In'
                            )}
                        </button>

                        {/*terms and conditions*/}
                    </form>
                    
                </div>
            </div>
        </div>
    )
}

export default Login