"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from 'react-redux';
import { registerRequest } from '@/store/slices/authSlice';
import { registerSchema, type RegisterFormData } from '@/lib/validations/auth';
import { RootState } from '@/store';
import { InputBox, ButtonBox } from "../../ui";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { error: serverError, loading } = useSelector((state: RootState) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    dispatch(registerRequest(data));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 via-green-200 to-green-300">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Register</h1>
        {serverError && (
          <p className="text-red-500 text-sm mb-4">{serverError}</p>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputBox
            id="firstName"
            label="First Name"
            placeholder="Enter your first name"
            register={register("firstName")}
            error={errors.firstName?.message}
          />
          <InputBox
            id="lastName"
            label="Last Name"
            placeholder="Enter your last name"
            register={register("lastName")}
            error={errors.lastName?.message}
          />
          <InputBox
            id="email"
            label="Email"
            placeholder="Enter your email"
            register={register("email")}
            error={errors.email?.message}
          />
          <InputBox
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            register={register("password")}
            error={errors.password?.message}
            showPasswordToggle={true}
          />
          <InputBox
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Re-enter your password"
            register={register("confirmPassword")}
            error={errors.confirmPassword?.message}
            showPasswordToggle={true}
          />
          <ButtonBox loading={loading} type="submit">
            Register
          </ButtonBox>
        </form>
        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <a href="/signin" className="text-green-600 hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
