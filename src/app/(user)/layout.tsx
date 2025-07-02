"use client";
import { AlertProvider } from "@/Context/AlertContext";
import { AuthProvider } from "@/Context/AuthContext";
import AlertComponent from "@/components/AlertComponent";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";

Amplify.configure(outputs);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen">
      <AlertProvider>
        <AlertComponent />
        <AuthProvider>
          {children}
        </AuthProvider>
      </AlertProvider>
    </div>
  );
}
