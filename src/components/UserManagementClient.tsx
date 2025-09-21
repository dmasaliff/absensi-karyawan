"use client";

import { useState } from 'react';

// --- Mendefinisikan Tipe Data untuk Karyawan ---
interface Employee {
    id: number;
    name: string;
    email: string;
    department: string;
    role: 'Employee' | 'Manager' | 'Admin';
}

// --- Komponen Utama Manajemen Karyawan ---
export default function UserManagementClient() {
    const [employees, setEmployees] = useState<Employee[]>([
        { id: 1, name: "Budi Santoso", email: "budi.s@example.com", department: "Marketing", role: "Employee" },
        { id: 2, name: "Citra Dewi", email: "citra.d@example.com", department: "Finance", role: "Manager" },
        { id: 3, name: "Agus Pratama", email: "agus.p@example.com", department: "Engineering", role: "Admin" },
        { id: 4, name: "Dewi Lestari", email: "dewi.l@example.com", department: "Marketing", role: "Employee" },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

    const openModal = (employee?: Employee) => {
        setIsModalOpen(true);
        if (employee) {
            setIsEditMode(true);
            setCurrentEmployee(employee);
        } else {
            setIsEditMode(false);
            setCurrentEmployee(null);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentEmployee(null);
    };

    const handleDelete = (employee: Employee) => {
        setEmployeeToDelete(employee);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (employeeToDelete) {
            setEmployees(employees.filter(emp => emp.id !== employeeToDelete.id));
            setIsDeleteModalOpen(false);
            setEmployeeToDelete(null);
        }
    };

    const cancelDelete = () => {
        setIsDeleteModalOpen(false);
        setEmployeeToDelete(null);
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const department = (form.elements.namedItem('department') as HTMLInputElement).value;
        const role = (form.elements.namedItem('role') as HTMLSelectElement).value as 'Employee' | 'Manager' | 'Admin';

        if (isEditMode && currentEmployee) {
            setEmployees(employees.map(emp =>
                emp.id === currentEmployee.id
                    ? { ...emp, name, email, department, role }
                    : emp
            ));
        } else {
            const newEmployee = {
                id: employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1,
                name,
                email,
                department,
                role
            };
            setEmployees([...employees, newEmployee]);
        }
        closeModal();
    };

    return (
        <div className="bg-cyan-400 min-h-screen p-4 sm:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-slate-800">Manajemen Karyawan</h1>
                    <button
                        onClick={() => openModal()}
                        className="py-2 px-6 bg-blue-500 text-white rounded-full font-semibold shadow-lg hover:bg-blue-600 transition-colors"
                    >
                        Tambah Karyawan
                    </button>
                </div>

                {/* Tabel Daftar Karyawan */}
                <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead>
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-500">Nama</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-500">Email</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-500">Departemen</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-500">Peran</th>
                                <th className="px-6 py-3 text-right text-sm font-semibold text-slate-500">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {employees.map(employee => (
                                <tr key={employee.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{employee.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{employee.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{employee.department}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                            {employee.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => openModal(employee)}
                                            className="text-blue-600 hover:text-blue-900 transition-colors"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(employee)}
                                            className="text-red-600 hover:text-red-900 transition-colors"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal untuk Tambah/Edit Karyawan */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full transform transition-all scale-100 ease-out duration-300">
                        <h3 className="text-2xl font-bold text-slate-800 mb-4">
                            {isEditMode ? "Edit Karyawan" : "Tambah Karyawan"}
                        </h3>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-slate-700 font-semibold mb-1">Nama</label>
                                <input
                                    type="text"
                                    name="name"
                                    defaultValue={currentEmployee?.name || ''}
                                    className="w-full p-2 border border-slate-300 rounded-lg"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-slate-700 font-semibold mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    defaultValue={currentEmployee?.email || ''}
                                    className="w-full p-2 border border-slate-300 rounded-lg"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-slate-700 font-semibold mb-1">Departemen</label>
                                <input
                                    type="text"
                                    name="department"
                                    defaultValue={currentEmployee?.department || ''}
                                    className="w-full p-2 border border-slate-300 rounded-lg"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-slate-700 font-semibold mb-1">Peran</label>
                                <select
                                    name="role"
                                    defaultValue={currentEmployee?.role || 'Employee'}
                                    className="w-full p-2 border border-slate-300 rounded-lg"
                                    required
                                >
                                    <option value="Employee">Karyawan</option>
                                    <option value="Manager">Manajer</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>
                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="py-2 px-6 bg-slate-200 text-slate-700 rounded-full font-semibold hover:bg-slate-300 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="py-2 px-6 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors"
                                >
                                    {isEditMode ? "Simpan Perubahan" : "Tambah"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
            {/* Modal Konfirmasi Hapus */}
            {isDeleteModalOpen && employeeToDelete && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm w-full transform transition-all scale-100 ease-out duration-300">
                        <h3 className="text-xl font-bold text-slate-800 mb-2">Konfirmasi Hapus</h3>
                        <p className="text-slate-600">Apakah Anda yakin ingin menghapus ${employeeToDelete.name}?</p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={cancelDelete}
                                className="py-2 px-6 bg-slate-200 text-slate-700 rounded-full font-semibold hover:bg-slate-300 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="py-2 px-6 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition-colors"
                            >
                                Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}