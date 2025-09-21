'use client'

import AdminDashboardClient from "./AdminDashboardClient";
import UserManagementClient from "./UserManagementClient";
import { useState } from "react";

export default function AdminPanel() {
    const [activeView, setActiveView] = useState<'dashboard' | 'users'>('dashboard');

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navigasi Utama */}
            <nav className="bg-white shadow-md p-4 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <span className="text-2xl font-bold text-slate-800">Admin Panel</span>
                    <div className="flex space-x-4">
                        <button
                            onClick={() => setActiveView('dashboard')}
                            className={`py-2 px-4 rounded-full font-semibold transition-colors ${
                                activeView === 'dashboard'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            }`}
                        >
                            Dashboard
                        </button>
                        <button
                            onClick={() => setActiveView('users')}
                            className={`py-2 px-4 rounded-full font-semibold transition-colors ${
                                activeView === 'users'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            }`}
                        >
                            Manajemen Karyawan
                        </button>
                    </div>
                </div>
            </nav>

            <main>
                {activeView === 'dashboard' ? <AdminDashboardClient /> : <UserManagementClient />}
            </main>
        </div>
    );
}