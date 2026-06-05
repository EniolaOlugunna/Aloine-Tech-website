import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  Users, 
  BarChart2, 
  GraduationCap, 
  PhoneCall, 
  FileCheck, 
  Sparkles, 
  MessageSquare, 
  Settings, 
  AlertCircle,
  TrendingUp,
  UserCheck
} from 'lucide-react';

interface SederXDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Student {
  id: string;
  name: string;
  grade: number;
  attendance: 'Present' | 'Absent' | 'Late';
  parentPhone: string;
}

export default function SederXDemoModal({ isOpen, onClose }: SederXDemoModalProps) {
  // Mock student state for real-time reactivity
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Chioma Adebayo', grade: 94, attendance: 'Present', parentPhone: '+234 803 123 0192' },
    { id: '2', name: 'Oluwaseun Bello', grade: 88, attendance: 'Present', parentPhone: '+234 816 456 4381' },
    { id: '3', name: 'Chinedu Okafor', grade: 97, attendance: 'Late', parentPhone: '+234 705 789 2930' },
    { id: '4', name: 'Amina Ibrahim', grade: 72, attendance: 'Absent', parentPhone: '+234 902 111 8301' },
    { id: '5', name: 'Tunde Balogun', grade: 91, attendance: 'Present', parentPhone: '+234 809 222 7203' },
  ]);

  // SMS Broadcast content
  const [smsText, setSmsText] = useState('Important: SederX reports that today is the end of the first term. Check grades in your parent portal!');
  const [sentSMSLogs, setSentSMSLogs] = useState<string[]>([]);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [activeTab, setActiveTab] = useState<'attendance' | 'grades' | 'sms'>('attendance');

  // Trigger simulated parent portal text messages
  const handleSendSMS = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsText.trim()) return;

    setIsBroadcasting(true);
    setTimeout(() => {
      const recipientCount = students.length;
      const logMsg = `[${new Date().toLocaleTimeString()}] Dispatched school broadcast to ${recipientCount} registered parent contacts: "${smsText}"`;
      setSentSMSLogs(prev => [logMsg, ...prev]);
      setIsBroadcasting(false);
      setSmsText('');
    }, 1200);
  };

  // Toggle student attendance
  const cycleAttendance = (studentId: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const nextStatus = s.attendance === 'Present' ? 'Absent' : s.attendance === 'Absent' ? 'Late' : 'Present';
        return { ...s, attendance: nextStatus };
      }
      return s;
    }));
  };

  // Modify individual grades
  const updateGrade = (studentId: string, newGrade: number) => {
    const val = Math.min(100, Math.max(0, newGrade));
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, grade: val } : s));
  };

  // Recalculate quick stats dynamically
  const totalStudents = students.length;
  const presentCount = students.filter(s => s.attendance === 'Present' || s.attendance === 'Late').length;
  const attendanceRate = ((presentCount / totalStudents) * 100).toFixed(0);
  const averageGrade = (students.reduce((acc, s) => acc + s.grade, 0) / totalStudents).toFixed(1);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay blur */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#004D40]/30 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Main container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-white border-2 border-[#004D40]/20 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden text-brand-teal max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-[#004D40] text-white p-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-xl">
                <GraduationCap className="w-6 h-6 text-[#26A69A]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold font-sans tracking-tight">SederX Operating Core</h3>
                  <span className="text-[10px] bg-[#26A69A] text-white py-0.5 px-2 rounded-full font-mono uppercase font-bold tracking-wider">Demo Sandbox</span>
                </div>
                <p className="text-xs text-teal-100 font-sans">
                  Interactive school portal playground: manage grades, daily check-ins, and unified SMS broadcasts.
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-1 px-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-white/90 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5 inline" />
            </button>
          </div>

          {/* Core Analytics Quick Counters Ribbon */}
          <div className="bg-[#004D40]/5 border-b border-[#004D40]/10 p-4 shrink-0">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white border border-[#004D40]/10 rounded-2xl p-3.5 flex flex-col justify-center items-center shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-[#26A69A]" />
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#004D40]/65 font-bold">Total Directory</span>
                </div>
                <span className="text-2xl font-extrabold text-brand-teal tracking-tight">{totalStudents} Students</span>
                <span className="text-[9px] text-[#26A69A] font-bold font-mono mt-0.5">Active Enrollment</span>
              </div>

              <div className="bg-white border border-[#004D40]/10 rounded-2xl p-3.5 flex flex-col justify-center items-center shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <UserCheck className="w-4 h-4 text-[#26A69A]" />
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#004D40]/65 font-bold">Attendance rate</span>
                </div>
                <span className="text-2xl font-extrabold text-emerald-600 tracking-tight">{attendanceRate}% Today</span>
                <span className="text-[9px] text-[#26A69A] font-bold font-mono mt-0.5">Real-time Check-ins</span>
              </div>

              <div className="bg-white border border-[#004D40]/10 rounded-2xl p-3.5 flex flex-col justify-center items-center shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-[#26A69A]" />
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#004D40]/65 font-bold">Class GPA AVG</span>
                </div>
                <span className="text-2xl font-extrabold text-[#26A69A] tracking-tight">{averageGrade} / 100</span>
                <span className="text-[9px] text-[#26A69A] font-bold font-mono mt-0.5">Recalculated Live</span>
              </div>
            </div>
          </div>

          {/* Interactive Playground Workspace */}
          <div className="flex-1 overflow-y-auto p-6 font-sans">
            {/* Tabs for different modules */}
            <div className="flex border-b border-[#004D40]/10 pb-4 mb-6 gap-3">
              <button
                onClick={() => setActiveTab('attendance')}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'attendance'
                    ? 'bg-[#004D40] text-white shadow-xs'
                    : 'bg-[#004D40]/5 hover:bg-[#004D40]/10 text-brand-teal'
                }`}
              >
                1. Orderly Attendance
              </button>
              <button
                onClick={() => setActiveTab('grades')}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'grades'
                    ? 'bg-[#004D40] text-white shadow-xs'
                    : 'bg-[#004D40]/5 hover:bg-[#004D40]/10 text-brand-teal'
                }`}
              >
                2. Live Grades Tracker
              </button>
              <button
                onClick={() => setActiveTab('sms')}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'sms'
                    ? 'bg-[#004D40] text-white shadow-xs'
                    : 'bg-[#004D40]/5 hover:bg-[#004D40]/10 text-brand-teal'
                }`}
              >
                3. Unified SMS Broadcast
              </button>
            </div>

            {/* TAB CONTENT 1: ATTENDANCE */}
            {activeTab === 'attendance' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="bg-[#26A69A]/10 border border-[#26A69A]/20 rounded-2xl p-4.5 text-xs text-[#004D40] leading-relaxed flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-[#26A69A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Interact with check-ins:</span> Click the attending status badge on any student below to cycle through <span className="font-semibold text-emerald-700">Present</span>, <span className="font-semibold text-red-700">Absent</span>, and <span className="font-semibold text-amber-700">Late</span>. Watch the live counter rate at the top automatically recompute dynamically!
                  </div>
                </div>

                <div className="overflow-hidden border border-[#004D40]/10 rounded-2xl bg-white shadow-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#004D40]/5 border-b border-[#004D40]/10 text-[10px] font-mono tracking-wider font-bold text-[#004D40]/80">
                        <th className="py-3 px-4">STUDENT NAME</th>
                        <th className="py-3 px-4">CURRENT STATUS</th>
                        <th className="py-3 px-4">PARENT CONTACT</th>
                        <th className="py-3 px-4 text-right">INTERACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {students.map((student) => (
                        <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 px-4 font-semibold text-brand-teal">
                            {student.name}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold select-none text-[10px] ${
                              student.attendance === 'Present' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : student.attendance === 'Late' 
                                  ? 'bg-amber-100 text-amber-800' 
                                  : 'bg-red-100 text-red-800'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                student.attendance === 'Present' 
                                  ? 'bg-emerald-600' 
                                  : student.attendance === 'Late' 
                                    ? 'bg-amber-600' 
                                    : 'bg-red-600'
                              }`} />
                              {student.attendance}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 font-mono">
                            {student.parentPhone}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => cycleAttendance(student.id)}
                              className="text-[10px] uppercase font-mono tracking-wider bg-[#004D40]/5 hover:bg-[#004D40]/10 text-brand-teal font-bold py-1.5 px-3 rounded-lg border border-[#004D40]/10 transition-colors cursor-pointer"
                            >
                              Toggle System Status
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* TAB CONTENT 2: GRADES */}
            {activeTab === 'grades' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="bg-[#26A69A]/10 border border-[#26A69A]/20 rounded-2xl p-4.5 text-xs text-[#004D40] leading-relaxed flex items-start gap-2.5">
                  <FileCheck className="w-5 h-5 text-[#26A69A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Real-time Grade Engine:</span> Adjust the test score sliders of any child below from <span className="font-semibold">0 to 100</span>. The global Class GPA Average in our top telemetry deck dynamically responds to your operations instantly!
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {students.map((student) => (
                    <div 
                      key={student.id} 
                      className="bg-white border border-[#004D40]/10 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-2xs hover:border-[#26A69A]/30 transition-all"
                    >
                      <div className="flex-1">
                        <p className="font-bold text-xs text-brand-teal">{student.name}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={student.grade}
                            onChange={(e) => updateGrade(student.id, parseInt(e.target.value))}
                            className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#26A69A]"
                          />
                        </div>
                      </div>
                      <div className="text-right shrink-0 bg-[#004D40]/5 border border-[#004D40]/10 rounded-xl p-2.5 min-w-[62px]">
                        <span className="text-[9px] uppercase tracking-wider font-mono text-slate-500 font-bold block">SCORE</span>
                        <span className={`text-sm font-bold font-mono tracking-tight ${
                          student.grade >= 90 
                            ? 'text-emerald-700' 
                            : student.grade >= 80 
                              ? 'text-brand-teal' 
                              : 'text-amber-700'
                        }`}>
                          {student.grade}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB CONTENT 3: SMS BROADCASTER */}
            {activeTab === 'sms' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Form dispatch side */}
                <div className="lg:col-span- così lg:col-span-5 flex flex-col gap-4">
                  <div className="bg-[#004D40]/5 rounded-2xl p-5 border border-[#004D40]/10">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-teal mb-3 flex items-center gap-1.5 border-b border-[#004D40]/10 pb-2">
                      <MessageSquare className="w-4 h-4 text-[#26A69A]" /> Broadcast Dispatcher
                    </h4>
                    
                    <form onSubmit={handleSendSMS} className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5 font-bold">
                          SMS text message content
                        </label>
                        <textarea
                          rows={4}
                          value={smsText}
                          onChange={(e) => setSmsText(e.target.value)}
                          placeholder="Type critical notice for school parents..."
                          className="w-full text-xs font-sans text-brand-teal p-3.5 border border-[#004D40]/20 rounded-xl focus:outline-none focus:border-[#26A69A] resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isBroadcasting}
                        className="w-full bg-[#004D40] hover:bg-[#00332a] text-white py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:bg-slate-300 disabled:cursor-not-allowed"
                      >
                        {isBroadcasting ? (
                          <>
                            <Settings className="w-4 h-4 animate-spin" />
                            Broadcasting...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Launch School broadCast
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>

                {/* Simulated Terminal and parent feeds */}
                <div className="lg:col-span-7 flex flex-col justify-between bg-zinc-900 text-teal-400 rounded-2xl p-5 font-mono text-[11px] min-h-[220px]">
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
                      <div className="flex items-center gap-2">
                        <PhoneCall className="w-3.5 h-3.5 text-[#26A69A]" />
                        <span className="text-[9px] tracking-wider text-zinc-500 font-bold uppercase">SMS Gateway Telemetry Logs</span>
                      </div>
                      <span className="text-[8px] bg-teal-500/10 text-[#26A69A] px-2 py-0.5 rounded font-bold uppercase tracking-widest">Connected</span>
                    </div>

                    <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                      {sentSMSLogs.length === 0 ? (
                        <div className="text-zinc-650 italic text-[10px] text-center py-6">
                          &gt;&gt; No broadcasts issued in this sandbox block yet.<br />Enter text on the left and click "Launch Broadcast".
                        </div>
                      ) : (
                        sentSMSLogs.map((log, index) => (
                          <div key={index} className="text-zinc-300 border-b border-zinc-800/40 pb-1.5 leading-normal">
                            <span className="text-teal-500 font-bold">&gt; </span> {log}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="text-[8px] text-zinc-550 pt-2 border-t border-zinc-800/60 mt-3">
                    Active parent gateways: {students.map(s => s.name.split(' ')[0]).join(', ')} (Parents reached)
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer Demo Disclaimer */}
          <div className="bg-slate-50 border-t border-[#004D40]/10 px-6 py-4.5 shrink-0 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5 font-sans font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#26A69A]" /> Fully sandboxed offline client state. Ready to sync with Twilio & SMS Gateways.
            </span>
            <button
              onClick={onClose}
              className="text-xs uppercase font-mono tracking-wider font-extrabold text-brand-teal hover:text-[#26A69A] transition-colors cursor-pointer"
            >
              Back to Overview
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
