import { useEffect, useState } from 'react';

const useLogic = (otpTimer) => {
  const [timer, setTimer] = useState(otpTimer);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTime) => prevTime - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Function to Resend OTP
  const handleResendOtp = (handleOnResendOtp = () => {}) => {
    if (timer === 0) {
      // Trigger your resend OTP logic here
      handleOnResendOtp();
      setTimer(otpTimer); // restart timer
    }
  };

  // Function to Format time in MM:SS
  const formatTime = (timeInSeconds) => {
    const minutes = String(Math.floor(timeInSeconds / 60)).padStart(2, '0');
    const seconds = String(timeInSeconds % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return {
    timer,
    handleResendOtp,
    formatTime,
  };
};

export default useLogic;
