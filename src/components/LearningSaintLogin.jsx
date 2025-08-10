import React, { useState } from 'react';
import logo from '../assests/logo.png';
import frame from '../assests/frame.png';

const LearningSaintLogin = ({ onLoginSuccess }) => {
  const [mobileNumber, setMobileNumber] = useState('+91 9874573783');
  const [otp, setOtp] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if mobile number matches hardcoded credential
      if (mobileNumber === '+91 9874573783' || mobileNumber === '9874573783') {
        setShowOtpInput(true);
        setError('');
      } else {
        setError('Invalid mobile number. Please use: +91 9874573783');
      }
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if OTP matches hardcoded credential
      if (otp === '1234') {
        // Login successful
        onLoginSuccess();
      } else {
        setError('Invalid OTP. Please use: 1234');
      }
    } catch (err) {
      setError('OTP verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToMobile = () => {
    setShowOtpInput(false);
    setOtp('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gray-600 flex items-center justify-center p-4 relative">
      {/* Main container with light gray border */}
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden max-w-6xl w-full border border-gray-200">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          
          {/* Left Section - Image Panel with exact beige background */}
          <div className="lg:w-1/2 bg-amber-50 p-8 flex flex-col">
            {/* Logo with exact positioning */}
            <div className="mb-8">
              <div className="flex items-start space-x-3">
                <img src={logo} alt="Learning Saint Logo" className="w-12 h-12 flex-shrink-0" />
                <div className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-gray-800 font-semibold text-lg">LEARNING</span>
                    <span className="text-orange-500 font-semibold text-lg ml-1">®</span>
                  </div>
                  <span className="text-orange-500 font-bold text-2xl">SAINT</span>
                </div>
              </div>
            </div>

            {/* Main Frame Image - centered */}
            <div className="flex-1 flex items-center justify-center">
              <img 
                src={frame} 
                alt="Learning Saint Frame" 
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>

          {/* Right Section - Login Form with pure white background */}
          <div className="lg:w-1/2 bg-white p-8 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              {/* Title with exact dark teal/blue color */}
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Login to your Account
              </h2>
              {/* Subtitle with lighter gray */}
              <p className="text-gray-500 mb-8 text-base">
                See what is going on with your business
              </p>

              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  {error}
                </div>
              )}

              {!showOtpInput ? (
                // Mobile Number Input Step
                <form onSubmit={handleSendOtp} className="space-y-6">
                  <div>
                    <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-2">
                      Mobile No.
                    </label>
                    <input
                      type="tel"
                      id="mobile"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full px-4 py-3 border border-orange-500 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="+91 9874573783"
                      disabled={isLoading}
                    />
                  </div>

                  {/* Login button with exact gradient */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending OTP...
                      </div>
                    ) : (
                      'Login'
                    )}
                  </button>
                </form>
              ) : (
                // OTP Input Step
                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div>
                    <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      id="otp"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full px-4 py-3 border border-orange-500 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-center text-2xl font-bold tracking-widest bg-white"
                      placeholder="0000"
                      maxLength="4"
                      disabled={isLoading}
                    />
                    <p className="text-xs text-gray-500 mt-1">Use: 1234</p>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={handleBackToMobile}
                      disabled={isLoading}
                      className="flex-1 py-3 px-6 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition-all duration-200 disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 py-3 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Verifying...
                        </div>
                      ) : (
                        'Verify OTP'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningSaintLogin;