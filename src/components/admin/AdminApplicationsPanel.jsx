"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  getAdminApplications,
  approveAdminApplication,
  rejectAdminApplication,
  setUserRole,
  getAdmins,
} from "@/app/actions";
import { useAuth } from "@/contexts/AuthProvider";

const FILTERS = ["ALL", "PENDING", "APPROVED", "REJECTED"];

export default function AdminApplicationsPanel() {
  const { user, getToken } = useAuth();

  const [applications, setApplications] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [filter, setFilter] = useState("PENDING");
  const [loadingApps, setLoadingApps] = useState(true);
  const [loadingAdmins, setLoadingAdmins] = useState(true);
  const [actionUid, setActionUid] = useState(null);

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

  /* ---------------- APPROVE ---------------- */
  async function handleApprove(uid) {
    setActionUid(uid);
    try {
      const res = await approveAdminApplication({
        idToken: await getToken(),
        uid,
      });

      if (res.type === "error") {
        toast.error(res.message);
        return;
      }

      toast.success("Admin approved");
      setApplications((prev) =>
        prev.map((a) => (a.uid === uid ? { ...a, status: "APPROVED" } : a))
      );
      fetchAdmins();
    } finally {
      setActionUid(null);
    }
  }

  /* ---------------- REJECT ---------------- */
  async function handleReject(uid) {
    setActionUid(uid);
    try {
      const res = await rejectAdminApplication({
        idToken: await getToken(),
        uid,
      });

      if (res.type === "error") {
        toast.error(res.message);
        return;
      }

      toast.success("Application rejected");
      setApplications((prev) =>
        prev.map((a) => (a.uid === uid ? { ...a, status: "REJECTED" } : a))
      );
    } finally {
      setActionUid(null);
    }
  }

  /* ---------------- DEMOTE ADMIN ---------------- */
  async function handleDemote(uid) {
    setActionUid(uid);
    try {
      const res = await setUserRole({
        idToken: await getToken(),
        targetUid: uid,
        role: "user",
      });

      if (res.type === "error") {
        toast.error(res.message);
        return;
      }

      toast.success("Admin role revoked");
      setAdmins((prev) => prev.filter((a) => a.uid !== uid));
    } finally {
      setActionUid(null);
    }
  }

  return (
    <div className="space-y-10">
      {/* ================= APPLICATIONS ================= */}
      <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border p-6 space-y-4">
        <h3 className="text-lg font-semibold">Admin Applications</h3>

        <div className="flex gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs border ${
                filter === f
                  ? "bg-purple-600 text-white"
                  : "border-zinc-300 dark:border-zinc-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loadingApps ? (
          <p className="text-sm text-zinc-500">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-zinc-500">No applications</p>
        ) : (
          <div className="divide-y">
            {filtered.map((app) => (
              <div
                key={app.uid}
                className="
        py-3
        flex flex-col gap-3
        sm:flex-row sm:items-center sm:justify-between
      "
              >
                {/* Left: User Info */}
                <div className="min-w-0">
                  <p className="font-medium truncate">{app.email}</p>
                  <p className="text-xs text-zinc-500">Status: {app.status}</p>
                </div>

                {/* Right: Actions */}
                {app.status === "PENDING" && (
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      disabled={actionUid === app.uid}
                      onClick={() => handleApprove(app.uid)}
                      className="
              flex-1 sm:flex-none
              px-3 py-2
              text-xs
              bg-green-600 text-white rounded
              disabled:opacity-50
            "
                    >
                      Approve
                    </button>

                    <button
                      disabled={actionUid === app.uid}
                      onClick={() => handleReject(app.uid)}
                      className="
              flex-1 sm:flex-none
              px-3 py-2
              text-xs
              bg-red-600 text-white rounded
              disabled:opacity-50
            "
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================= ADMINS ================= */}
      <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border p-6 space-y-4">
        <h3 className="text-lg font-semibold">Current Admins</h3>

        {loadingAdmins ? (
          <p className="text-sm text-zinc-500">Loading admins…</p>
        ) : admins.length === 0 ? (
          <p className="text-sm text-zinc-500">No admins found</p>
        ) : (
          <div className="divide-y">
            {admins.map((admin) => (
              <div
                key={admin.uid}
                className=" py-3
        flex flex-col gap-3
        sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-col justify-evenly">
                  <p className="font-semibold text-md">{admin.displayName}</p>
                  <p className="font-medium text-sm mt-2">{admin.email}</p>
                  <p className="text-xs text-zinc-500">Role: {admin.role}</p>
                </div>

                {admin.role === "admin" && (
                  <button
                    disabled={actionUid === admin.uid}
                    onClick={() => handleDemote(admin.uid)}
                    className="px-3 py-1 text-xs bg-yellow-600 text-white rounded"
                  >
                    Remove Admin
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
