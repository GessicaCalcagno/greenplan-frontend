import RequireAuth from "@/components/auth/RequireAuth";
import AppHeader from "@/components/layout/AppHeader";

export default function AppLayout({ children }) {
  return (
    <RequireAuth>
      <AppHeader />
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pb-10">
        {children}
      </div>
    </RequireAuth>
  );
}