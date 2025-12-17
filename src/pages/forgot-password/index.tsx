"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { requestOtp, verifyOtp } from "@/store/slices/authSlice";
import { RootState } from "@/store";
import { InputBox, ButtonBox } from "@/ui";

export default function ForgotPasswordPage() {
  const dispatch = useDispatch();
  const { loading, error, otpRequested } = useSelector((s: RootState) => s.auth);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const request = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(requestOtp({ email, purpose: "reset" }) as any);
  };

  const reset = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(verifyOtp({ email, code, purpose: "reset", newPassword }) as any);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 via-green-200 to-green-300">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Forgot Password</h1>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {!otpRequested ? (
          <form onSubmit={request}>
            <InputBox
              id="email"
              label="Email"
              placeholder="Enter your email"
              register={{ onChange: (e: any) => setEmail(e.target.value) } as any}
              error={undefined}
            />
            <ButtonBox loading={loading} type="submit">Send OTP</ButtonBox>
          </form>
        ) : (
          <form onSubmit={reset}>
            <InputBox
              id="code"
              label="OTP Code"
              placeholder="Enter OTP"
              register={{ onChange: (e: any) => setCode(e.target.value) } as any}
              error={undefined}
            />
            <InputBox
              id="newPassword"
              label="New Password"
              type="password"
              placeholder="Enter new password"
              register={{ onChange: (e: any) => setNewPassword(e.target.value) } as any}
              error={undefined}
            />
            <ButtonBox loading={loading} type="submit">Reset Password</ButtonBox>
          </form>
        )}
      </div>
    </div>
  );
}


