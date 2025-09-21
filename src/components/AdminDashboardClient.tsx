"use client";

import { useState } from 'react';
import BarChart from '@/components/BarChart';

interface Employee {
    id: number;
    name: string;
    department: string;
    clockInTime: string;
}

// --- Data Mock untuk Demonstrasi ---
const MOCK_STATS = {
    todayAttendance: 25,
    totalHoursThisWeek: 120,
    pendingLeaveRequests: 3,
};

const MOCK_EMPLOYEES = [
    { id: 1, name: "Budi Santoso", department: "Marketing", clockInTime: "08:30" },
    { id: 2, name: "Citra Dewi", department: "Finance", clockInTime: "08:45" },
    { id: 3, name: "Agus Pratama", department: "Engineering", clockInTime: "09:10" },
    { id: 4, name: "Dewi Lestari", department: "Marketing", clockInTime: "08:00" },
    { id: 5, name: "Eko Nugroho", department: "Engineering", clockInTime: "09:05" },
];

const MOCK_DEPARTMENT_HOURS = [
    { department: "Marketing", hours: 45 },
    { department: "Finance", hours: 30 },
    { department: "Engineering", hours: 60 },
];

export default function AdminDashboardClient() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

    const openScheduleModal = (employee: Employee) => {
        setSelectedEmployee(employee);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedEmployee(null);
    };

    return (
        <div className="bg-cyan-400 min-h-screen p-4 sm:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                <h1 className="text-3xl font-bold text-slate-800">Dashboard Admin</h1>

                {/* Statistik Utama */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <h3 className="text-sm font-semibold text-slate-500">Kehadiran Hari Ini</h3>
                        <p className="text-4xl font-bold text-slate-800 mt-2">{MOCK_STATS.todayAttendance}</p>
                        <p className="text-sm text-slate-400 mt-1">karyawan masuk</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <h3 className="text-sm font-semibold text-slate-500">Jam Kerja Mingguan</h3>
                        <p className="text-4xl font-bold text-slate-800 mt-2">{MOCK_STATS.totalHoursThisWeek} <span className="text-sm font-normal">jam</span></p>
                        <p className="text-sm text-slate-400 mt-1">total jam kerja tim</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <h3 className="text-sm font-semibold text-slate-500">Permintaan Cuti</h3>
                        <p className="text-4xl font-bold text-slate-800 mt-2">{MOCK_STATS.pendingLeaveRequests}</p>
                        <p className="text-sm text-slate-400 mt-1">menunggu persetujuan</p>
                    </div>
                </div>

                {/* Grafik & Laporan */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <h3 className="text-xl font-semibold text-slate-700 mb-4">Jam Kerja per Departemen</h3>
                        <BarChart data={MOCK_DEPARTMENT_HOURS} />
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 flex flex-col items-start">
                        <h3 className="text-xl font-semibold text-slate-700 mb-4">Laporan Absensi</h3>
                        <p className="text-sm text-slate-500 mb-4">
                        Pilih rentang waktu dan unduh laporan absensi tim Anda.
                        </p>
                        <select className="p-2 border border-slate-300 rounded-lg w-full mb-4">
                        <option>Mingguan</option>
                        <option>Bulanan</option>
                        <option>Tahunan</option>
                        </select>
                        <button className="py-2 px-6 bg-blue-500 text-white rounded-full font-semibold shadow-lg hover:bg-blue-600 transition-colors">
                        Unduh Laporan (CSV)
                        </button>
                    </div>
                </div>

                {/* Tabel Manajemen Karyawan */}
                <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 overflow-x-auto">
                    <h3 className="text-xl font-semibold text-slate-700 mb-4">Manajemen Jadwal Karyawan</h3>
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead>
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-500">Nama</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-500">Departemen</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-500">Status Kehadiran</th>
                                <th className="px-6 py-3 text-right text-sm font-semibold text-slate-500">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {MOCK_EMPLOYEES.map(employee => (
                                <tr key={employee.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{employee.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{employee.department}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            Masuk ({employee.clockInTime})
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => openScheduleModal(employee)}
                                            className="text-blue-600 hover:text-blue-900 transition-colors"
                                        >
                                            Kelola Jadwal
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {/* Modal untuk mengelola jadwal */}
            {isModalOpen && selectedEmployee && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-xl shadow-2xl max-w-lg w-full transform transition-all scale-100 ease-out duration-300">
                        <h3 className="text-2xl font-bold text-slate-800 mb-4">Kelola Jadwal: {selectedEmployee.name}</h3>
                        <p className="text-slate-500 mb-6">Di sini Anda bisa menambahkan kalender interaktif untuk membuat dan mengedit jadwal.</p>
                        <div className="space-y-4">
                            <label className="block text-slate-700">Pilih Tanggal</label>
                            <input type="date" className="w-full p-2 border border-slate-300 rounded-lg" />
                            <label className="block text-slate-700">Waktu Mulai</label>
                            <input type="time" className="w-full p-2 border border-slate-300 rounded-lg" />
                            <label className="block text-slate-700">Waktu Selesai</label>
                            <input type="time" className="w-full p-2 border border-slate-300 rounded-lg" />
                        </div>
                        <div className="mt-8 flex justify-end gap-3">
                            <button
                                onClick={closeModal}
                                className="py-2 px-6 bg-slate-200 text-slate-700 rounded-full font-semibold hover:bg-slate-300 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                onClick={closeModal}
                                className="py-2 px-6 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors"
                            >
                                Simpan Jadwal
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}