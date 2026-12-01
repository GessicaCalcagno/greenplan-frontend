import AuthForm from "@/components/auth/AuthForm";

export const metadata = { title: "Accedi · GreenPlan" };

export default function AccediPage() {
  return <AuthForm mode="login" />;
}