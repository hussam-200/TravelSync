import React, { useState } from 'react';
import { login, register } from '../services/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (isRegistering) {
        await register(email, password); // Assuming register only needs email and password for now
        alert('Registration successful! Please log in.');
        setIsRegistering(false);
      } else {
        await login(email, password);
        alert('Login successful!');
        // Redirect or update UI after successful login
        window.location.href = '/profile'; // Simple redirect for now
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container mx-auto p-4 flex justify-center items-center min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">{isRegistering ? 'Register' : 'Login'}</h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full">
            {isRegistering ? 'Register' : 'Login'}
          </button>
        </form>
        <p className="text-center mt-4">
          {isRegistering ? 'Already have an account?' : 'Don\'t have an account?'}{' '}
          <span
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            {isRegistering ? 'Login' : 'Register'}
          </span>
        </p>
        {!isRegistering && (
          <p className="text-center mt-2">
            <a href="/forgot-password" className="text-blue-600 hover:underline">Forgot Password?</a>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
