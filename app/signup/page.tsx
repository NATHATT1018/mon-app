// app/signup/page.tsx
"use client";

import SignupForm from "@/components/SignupForm";
import React from "react";


export default function SignupPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
    }}>

      <SignupForm />
    </div>
  );
}