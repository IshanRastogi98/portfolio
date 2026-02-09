"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, X, ShieldAlert, ShieldCheck, User, Users, RefreshCw, Loader2 } from "lucide-react";

import {
  getAdminApplications,
  approveAdminApplication,
  rejectAdminApplication,
  setUserRole,
  getAdmins,
} from "@/app/actions";
import { useAuth } from "@/contexts/AuthProvider";
import { cn } from "@/lib/utils";
import DashboardCard from "./DashboardCard";
import DashboardHeader from "./DashboardHeader";
import GenericConfirmDialog from "@/app/(app)/admin/dashboard/GenericConfirmDialog";


const FILTERS = ["ALL", "PENDING", "APPROVED", "REJECTED"];

export default function AdminApplicationsPanel() {
  const { user, getToken } = useAuth();

  const [applications, setApplications] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [filter, setFilter] = useState("PENDING");
  const [loadingApps, setLoadingApps] = useState(true);
  const [loadingAdmins, setLoadingAdmins] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isRevoking, setIsRevoking] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);


  const [confirmation, setConfirmation] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);

  /* ---------------- MASTER GUARD ---------------- */
  if (!user || user.role !== "master") return null;

  /* ---------------- FETCH APPLICATIONS ---------------- */
  async function fetchApps() {
    try {
      const res = await getAdminApplications({
        idToken: await getToken(),
      });

      if (res.type === "success") setApplications(res.data);
      else toast.error(res.message);
    } catch {
      toast.error("Failed to load admin applications");
    } finally {
      setLoadingApps(false);
    }
  }

  useEffect(() => {
    fetchApps();
  }, []);

  /* ---------------- FETCH ADMINS ---------------- */
  async function fetchAdmins() {
    try {
      const res = await getAdmins({ idToken: await getToken() });
      if (res.type === "success") setAdmins(res.data);
      else toast.error(res.message);
    } catch {
      toast.error("Failed to load admins");
    } finally {
      setLoadingAdmins(false);
    }
  }
  useEffect(() => {
    fetchAdmins();
  }, []);

  /* ---------------- FILTER ---------------- */
  const filtered =
    filter === "ALL"
      ? applications
      : applications.filter((a) => a.status === filter);

  /* ---------------- REQUEST ACTIONS ---------------- */
  function requestApprove(app) {
    setConfirmation({ type: "APPROVE", uid: app.uid, email: app.email });
  }

  function requestReject(app) {
    setConfirmation({ type: "REJECT", uid: app.uid, email: app.email });
  }

  function requestDemote(admin) {
    setConfirmation({
      type: "REVOKE",
      uid: admin.uid,
      email: admin.email,
      displayName: admin.displayName,
    });
  }

  /* ---------------- EXECUTE CONFIRMED ACTION ---------------- */
  async function handleConfirmAction() {
    if (!confirmation) return;
    setIsConfirming(true);

    const { type, uid } = confirmation;
    const token = await getToken();

    try {
      let res;
      if (type === "APPROVE") {
        setIsApproving(true);
        res = await approveAdminApplication({ idToken: token, uid });
      } else if (type === "REJECT") {
        setIsRejecting(true);
        res = await rejectAdminApplication({ idToken: token, uid });
      } else if (type === "REVOKE") {
        setIsRevoking(true);
        res = await setUserRole({ idToken: token, targetUid: uid, role: "user" });
      }

      if (res.type === "error") {
        toast.error(res.message);
        return;
      }

      // Success feedback
      toast.success(
        type === "APPROVE"
          ? "Admin approved successfully"
          : type === "REJECT"
            ? "Application rejected"
            : "Access revoked successfully"
      );

      // Optimistic / Local Update
      if (type === "APPROVE") {
        setApplications((prev) =>
          prev.map((a) => (a.uid === uid ? { ...a, status: "APPROVED" } : a))
        );
        fetchAdmins(); // Refresh admins list as we just added one
      } else if (type === "REJECT") {
        setApplications((prev) =>
          prev.map((a) => (a.uid === uid ? { ...a, status: "REJECTED" } : a))
        );
      } else if (type === "REVOKE") {
        setAdmins((prev) => prev.filter((a) => a.uid !== uid));
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred during the operation");
    } finally {
      setIsConfirming(false);
      setConfirmation(null);
      setIsApproving(false);
      setIsRejecting(false);
      setIsRevoking(false);
    }
  }

  /* ---------------- REFRESH ---------------- */
  async function handleRefresh() {
    setIsRefreshing(true);
    try {
      await Promise.all([fetchApps(), fetchAdmins()]);
      toast.success("Data refreshed");
    } catch (error) {
      toast.error("Failed to refresh data");
    } finally {
      setIsRefreshing(false);
    }
  }

  return (
    <>
      <div className="space-y-8 mt-12">
        <DashboardHeader
          title="Access Management"
          description="Manage admin access requests and current active administrators."
        >
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white rounded-xl font-medium border border-white/10 transition-all disabled:opacity-50 group"
          >
            <RefreshCw
              className={cn(
                "h-4 w-4 group-hover:text-purple-400 transition-colors",
                isRefreshing && "animate-spin text-purple-400"
              )}
            />
            <span className="group-hover:text-purple-100 transition-colors">
              Refresh
            </span>
          </button>
        </DashboardHeader>



        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ================= APPLICATIONS ================= */}
          <DashboardCard className="h-full flex flex-col">
            <div className="flex flex-col sm:flex-row gap-4 items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <Users className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Requests</h3>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center justify-start bg-white/5 p-1 rounded-lg">
                {FILTERS.map((f) => {
                  // Only show full text on larger screens or selected
                  const isSelected = filter === f;
                  return (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={cn(
                        "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                        isSelected
                          ? "bg-purple-600 text-white shadow-lg"
                          : "text-zinc-400 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {f === "ALL" ? "All" : f[0] + f.slice(1).toLowerCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[400px] space-y-3 custom-scrollbar">
              {loadingApps ? (
                <div className="flex flex-col items-center justify-center py-10 text-zinc-500 gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current" />
                  <p className="text-sm">Loading requests...</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-zinc-500 border border-dashed border-zinc-800 rounded-xl">
                  <p className="text-sm">No {filter.toLowerCase()} applications</p>
                </div>
              ) : (
                filtered.map((app) => (
                  <div
                    key={app.uid}
                    className="group p-4 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-zinc-800 to-zinc-900 flex items-center justify-center shrink-0 border border-white/10">
                        <span className="text-xs font-bold text-zinc-400">
                          {app.email.substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-zinc-200 truncate pr-4">
                          {app.email}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={cn(
                              "text-[10px] px-2 py-0.5 rounded-full border border-white/5 uppercase font-bold tracking-wider",
                              app.status === "PENDING" &&
                              "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
                              app.status === "APPROVED" &&
                              "bg-green-500/10 text-green-500 border-green-500/20",
                              app.status === "REJECTED" &&
                              "bg-red-500/10 text-red-500 border-red-500/20"
                            )}
                          >
                            {app.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    {app.status === "PENDING" && (
                      <div className="flex items-center gap-2">
                        <button
                          disabled={isApproving || isRejecting}
                          onClick={() => requestApprove(app)}
                          className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/20 transition-colors"
                          title="Approve"
                        >
                          {isApproving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                        </button>
                        <button
                          disabled={isApproving || isRejecting}
                          onClick={() => requestReject(app)}
                          className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 transition-colors"
                          title="Reject"
                        >
                          {isRejecting ? <Loader2 className="w-4 h-4 animate-spin" /> : <X className="w-4 h-4" />}
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </DashboardCard>

          {/* ================= ADMINS ================= */}
          <DashboardCard className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Active Admins</h3>
              </div>
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                {admins.length} Users
              </span>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[400px] space-y-3 custom-scrollbar">
              {loadingAdmins ? (
                <div className="flex flex-col items-center justify-center py-10 text-zinc-500 gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current" />
                  <p className="text-sm">Loading admins...</p>
                </div>
              ) : admins.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-zinc-500 border border-dashed border-zinc-800 rounded-xl">
                  <p className="text-sm">No active admins found</p>
                </div>
              ) : (
                admins.map((admin) => (
                  <div
                    key={admin.uid}
                    className="group p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/[0.07] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center shrink-0 border border-white/10">
                        <User className="w-5 h-5 text-indigo-300" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-white truncate">
                          {admin.displayName || "Unknown User"}
                        </p>
                        <p className="text-xs text-zinc-400 truncate mt-0.5">
                          {admin.email}
                        </p>
                        <div className="flex gap-2 mt-1.5">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 uppercase font-bold tracking-wider">
                            {admin.role}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    {admin.role === "admin" && (
                      <button
                        disabled={isRevoking}
                        onClick={() => requestDemote(admin)}
                        className="
                                                flex items-center gap-2 px-3 py-2 rounded-lg 
                                                bg-red-500/5 text-red-500 
                                                hover:bg-red-500/10 border border-red-500/10 
                                                transition-all text-xs font-semibold
                                                whitespace-nowrap
                                            "
                      >
                        {isRevoking ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                        {isRevoking ? "Revoking..." : "Revoke Access"}
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </DashboardCard>
        </div>
      </div>
      {/* Confirmation Dialog */}
      <GenericConfirmDialog
        isOpen={!!confirmation}
        onClose={() => setConfirmation(null)}
        onConfirm={handleConfirmAction}
        isLoading={isConfirming}
        title={
          confirmation?.type === "APPROVE"
            ? "Approve Admin Access?"
            : confirmation?.type === "REJECT"
              ? "Reject Application?"
              : "Revoke Admin Access?"
        }
        description={
          confirmation?.type === "APPROVE"
            ? `Are you sure you want to grant admin access to ${confirmation.email}?`
            : confirmation?.type === "REJECT"
              ? `Are you sure you want to reject the application from ${confirmation.email}?`
              : `Are you sure you want to remove admin privileges from ${confirmation?.displayName || confirmation?.email
              }?`
        }
        confirmLabel={
          confirmation?.type === "APPROVE"
            ? "Approve Access"
            : confirmation?.type === "REJECT"
              ? "Reject Application"
              : "Revoke Access"
        }
        variant={confirmation?.type === "APPROVE" ? "success" : "danger"}
      />
    </>

  );
}