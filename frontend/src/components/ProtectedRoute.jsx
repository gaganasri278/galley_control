import { LockKeyhole, ShieldAlert } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { getDefaultRouteForRole, getRoleLabel, useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900 text-[#1F2937] dark:text-slate-100 flex items-center justify-center p-6">
        <div className="rounded-2xl border border-[#E5E7EB] dark:border-slate-800 bg-[#FFF7ED] dark:bg-slate-800 px-6 py-5 text-sm font-medium text-[#1F2937] dark:text-slate-200 shadow-sm">
          Restoring Orderly session...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: `${location.pathname}${location.search}` }}
        replace
      />
    );
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const fallbackRoute = getDefaultRouteForRole(user.role);
    return (
      <div className="min-h-screen bg-[#FFF7ED] dark:bg-slate-900 text-[#1F2937] dark:text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl border border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 text-center shadow-sm">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#FFEDD5] dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 flex items-center justify-center text-[#F97316]">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              403 • Unauthorised Route
            </div>
            <h1 className="text-lg font-bold text-[#1F2937] dark:text-white">
              Access Restricted for {getRoleLabel(user.role)}
            </h1>
            <p className="text-xs text-[#6B7280] dark:text-slate-400">
              Signed in as <strong className="text-[#1F2937] dark:text-slate-200">{user.email}</strong>. You do not have permission to open{" "}
              <code className="text-[#F97316]">{location.pathname}</code>.
            </p>
          </div>
          <Link
            to={fallbackRoute}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] transition shadow-sm"
          >
            <LockKeyhole className="w-4 h-4" />
            Return to My {getRoleLabel(user.role)} Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
