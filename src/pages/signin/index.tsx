"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { InputBox, ButtonBox } from "../../ui";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from 'react-redux';
import { loginRequest, requestOtp, verifyOtp } from '@/store/slices/authSlice';
import { loginSchema, type LoginFormData } from '@/lib/validations/auth';
import { RootState } from '@/store';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [useOtp, setUseOtp] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const dispatch = useDispatch();
  const { error: serverError, loading } = useSelector((state: RootState) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    if (useOtp) {
      dispatch(requestOtp({ email: data.email, purpose: 'login' }) as any);
    } else {
      dispatch(loginRequest(data));
    }
  };

  const onVerifyOtp = (data: LoginFormData) => {
    dispatch(verifyOtp({ email: data.email, code: otpCode, purpose: 'login' }) as any);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 via-green-200 to-green-300">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-extrabold text-center mb-6 text-gray-800"
        >
          Login
        </motion.h2>
        {serverError && (
          <motion.div className="text-red-500 text-sm mb-4">
            {serverError}
          </motion.div>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputBox
            id="email"
            label="Email"
            placeholder="Enter your email"
            register={register("email")}
            error={errors.email?.message}
          />
          {!useOtp ? (
            <>
              <InputBox
                id="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                register={register("password")}
                error={errors.password?.message}
                showPasswordToggle={true}
              />
              <ButtonBox loading={loading} type="submit">
                Login
              </ButtonBox>
            </>
          ) : (
            <>
              <InputBox
                id="otpCode"
                label="OTP Code"
                placeholder="Enter OTP"
                register={{} as any}
                error={undefined}
                onChange={(e: any) => setOtpCode(e.target.value)}
              />
              <ButtonBox loading={loading} type="button" onClick={handleSubmit(onVerifyOtp)}>
                Verify OTP
              </ButtonBox>
            </>
          )}
        </form>
        <div className="flex justify-between mt-3 text-sm">
          <button className="text-green-600 hover:underline" onClick={() => setUseOtp(!useOtp)}>
            {useOtp ? 'Use Password Login' : 'Use OTP Login'}
          </button>
          <a href="/forgot-password" className="text-green-600 hover:underline">
            Forgot password?
          </a>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-sm text-center text-gray-600"
        >
          Don't have an account?{" "}
          <a href="/signup" className="text-green-600 hover:underline">
            Register
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
