"use client";

import Image from 'next/image';
import user from '@public/user.png';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const getFormattedDate = () => {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' } as const;
  return new Date().toLocaleDateString('id-ID', options);
};

// SIMULASI DATABASE
const MOCK_NOTIFICATIONS = [
  { id: 1, text: "Selamat, Anda adalah Karyawan Terbaik Bulan Ini!", type: "success" },
  { id: 2, text: "Pengumuman: Rapat tim akan diadakan pada pukul 14:00.", type: "info" },
  { id: 3, text: "Perhatian: Sistem akan mengalami pemeliharaan pada 25 Oktober.", type: "warning" },
];

const MOCK_SCHEDULE = [
  { day: "Senin", hours: "09:00 - 17:00" },
  { day: "Selasa", hours: "09:00 - 17:00" },
  { day: "Rabu", hours: "09:00 - 17:00" },
  { day: "Kamis", hours: "09:00 - 17:00" },
  { day: "Jumat", hours: "09:00 - 17:00" },
  { day: "Sabtu", hours: "Libur" },
  { day: "Minggu", hours: "Libur" },
];

const MOCK_DAILY_HOURS = 8.5;
const MOCK_WEEKLY_HOURS = 42;

export default function DashboardClient() {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<Date | null>(null);
  const [currentDate, setCurrentDate] = useState(getFormattedDate());
  const [dailyHours, setDailyHours] = useState(MOCK_DAILY_HOURS);
  const [weeklyHours] = useState(MOCK_WEEKLY_HOURS);

  const handleCheckInOut = () => {
    if (isClockedIn) {
      setIsClockedIn(false);
      setClockInTime(null);
      console.log("Clocked out at:", new Date().toLocaleTimeString());
    } else {
      setIsClockedIn(true);
      setClockInTime(new Date());
      console.log("Clocked in at:", new Date().toLocaleTimeString());
    }
  };

  // Efek untuk memperbarui tanggal setiap detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(getFormattedDate());
      if (isClockedIn && clockInTime) {
        // Perbaikan: Gunakan non-null assertion operator (!) pada clockInTime
        const durationInHours = (new Date().getTime() - clockInTime!.getTime()) / 1000 / 60 / 60;
        setDailyHours(parseFloat(durationInHours.toFixed(2)));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isClockedIn, clockInTime]);

  // Tampilan komponen
  return (
    <div className="bg-cyan-400 min-h-screen p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Kolom Kiri: Ringkasan & Notifikasi */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header & Tombol Clock-in/out */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Selamat Datang!</h1>
              <p className="text-slate-500 mt-1">{currentDate}</p>
            </div>
            <div className='flex justify-between gap-4'>
              <Link href='/profile'>
              <Image src={user} alt="User Avatar" width={50} height={50} className="rounded-full" />
            </Link>
            <button
              onClick={handleCheckInOut}
              className={`py-3 px-6 text-lg font-semibold rounded-full shadow-lg transition-transform transform hover:scale-105 ${
                isClockedIn
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-green-500 text-white hover:bg-green-600'
              }`}
            >
              {isClockedIn ? 'Selesai bekerja' : 'Mulai bekerja'}
            </button>
            </div>
          </div>

          {/* Ringkasan Jam Kerja */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-700">Jam Kerja Harian</h3>
              <p className="text-4xl font-bold text-slate-800 mt-2">{dailyHours} <span className="text-slate-500 text-base font-normal">jam</span></p>
              <p className="text-sm text-slate-400 mt-1">
                {isClockedIn ? `Dimulai pukul ${clockInTime!.toLocaleTimeString()}` : "Belum dicatat hari ini"}
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-700">Jam Kerja Mingguan</h3>
              <p className="text-4xl font-bold text-slate-800 mt-2">{weeklyHours} <span className="text-slate-500 text-base font-normal">jam</span></p>
              <p className="text-sm text-slate-400 mt-1">Total jam kerja sampai saat ini</p>
            </div>
          </div>

          {/* Pengumuman & Notifikasi Penting */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-700 mb-4">Notifikasi & Pengumuman</h3>
            <div className="space-y-3">
              {MOCK_NOTIFICATIONS.map(notif => (
                <div key={notif.id} className={`p-4 rounded-lg flex items-start gap-3 ${
                  notif.type === 'success' ? 'bg-green-100 text-green-800' :
                  notif.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  <div className="flex-shrink-0">
                    {notif.type === 'success' && <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                    {notif.type === 'info' && <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                    {notif.type === 'warning' && <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
                  </div>
                  <p className="text-sm font-medium">{notif.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Jadwal Kerja */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-700 mb-4">Jadwal Kerja</h3>
            <ul className="space-y-3">
              {MOCK_SCHEDULE.map((schedule, index) => (
                <li key={index} className="flex justify-between items-center bg-slate-200 p-3 rounded-lg">
                  <span className="font-medium text-slate-600">{schedule.day}</span>
                  <span className="text-slate-500">{schedule.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}