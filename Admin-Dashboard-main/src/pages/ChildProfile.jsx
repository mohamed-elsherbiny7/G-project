import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft, Pill, LayoutDashboard, Target,
  Award, AlertCircle, Trophy, Clock, ShieldCheck, User,
  PlaySquare, Timer, Calendar, Mail, CreditCard, Lock, Eye, EyeOff, Venus, Mars
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { parentsData, childrenData, getChildTotalScore } from '../data/mockData';

const ChildProfile = () => {
  const { id } = useParams();
  const childId = id;
  const navigate = useNavigate();
  const { state } = useLocation();

  const childData = useMemo(() => {
    return childrenData.find(c => String(c.id) === String(childId));
  }, [childId, childrenData]);

  const [meds, setMeds] = useState(() => childData?.meds?.filter(m => m !== '' && m !== 'لا يوجد') || []);
  const [showPassword, setShowPassword] = useState(false);

  const rank = useMemo(() => {
    // حساب الترتيب العالمي دايماً بناءً على إجمالي النقاط (تجاهل ترتيب الجدول الديناميكي)
    const sorted = [...childrenData].sort((a, b) => getChildTotalScore(b) - getChildTotalScore(a));
    const index = sorted.findIndex(c => String(c.id) === String(childId));
    return index !== -1 ? index + 1 : '??';
  }, [childId, childrenData]);

  if (!childData) return (
    <div className="flex h-screen items-center justify-center bg-slate-50 font-sans" dir="rtl">
      <div className="text-center p-10 bg-white rounded-3xl shadow-sm border border-slate-100">
        <AlertCircle size={48} className="mx-auto text-slate-300 mb-4" />
        <p className="font-bold text-slate-400">بيانات الطفل غير متوفرة حالياً</p>
      </div>
    </div>
  );

  const skillsData = [
    { label: 'بيانو', key: 'piano', totalPoints: childData.skills?.piano?.pts || 0, color: 'from-blue-500 to-cyan-400' },
    { label: 'إكسيليفون', key: 'xylophone', totalPoints: childData.skills?.xylophone?.pts || 0, color: 'from-indigo-600 to-purple-500' },
    { label: 'بازل', key: 'puzzle', totalPoints: childData.skills?.puzzle?.pts || 0, color: 'from-emerald-500 to-teal-400' },
    { label: 'مطابقة الذاكرة', key: 'memoryMatching', totalPoints: childData.skills?.memoryMatching?.pts || 0, color: 'from-amber-500 to-orange-400' },
    { label: 'أصوات الحيوانات', key: 'animalSounds', totalPoints: childData.skills?.animalSounds?.pts || 0, color: 'from-rose-500 to-pink-400' },
    { label: 'الشكل والظل', key: 'ShapeAndShadow', totalPoints: childData.skills?.ShapeAndShadow?.pts || 0, color: 'from-slate-500 to-slate-400' },
    { label: 'شخبطة', key: 'scribble', totalPoints: childData.skills?.scribble?.pts || 0, color: 'from-teal-500 to-emerald-400' },
    { label: 'تلوين الحيوانات', key: 'animalColoring', totalPoints: childData.skills?.animalColoring?.pts || 0, color: 'from-purple-500 to-violet-400' },
    { label: 'رسم وتلوين', key: 'drawAndColor', totalPoints: childData.skills?.drawAndColor?.pts || 0, color: 'from-pink-500 to-rose-400' }
  ];
  const totalPoints = skillsData.reduce((sum, skill) => sum + skill.totalPoints, 0);
  const topSkill = [...skillsData].sort((a, b) => b.totalPoints - a.totalPoints)[0] || { label: '---', totalPoints: 0 };

  return (
    <div className="p-8 md:p-12 bg-custom-gradient min-h-screen font-sans text-right relative overflow-hidden" dir="rtl">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] bg-indigo-300/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-12 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-indigo-600">
            <LayoutDashboard size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">ملف الطفل {childData.name} </h1>
            <p className="text-xs text-indigo-100 font-bold uppercase tracking-wider">تحليل الأداء الرقمي والمهاري</p>
          </div>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-white text-slate-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all font-bold text-sm flex items-center gap-2 group"
        >
          رجوع للرئيسية <ChevronLeft size={18} className="transition-transform group-hover:-translate-x-1" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 relative z-10">
        {/* Left Column */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Profile Card */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white/70 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <div className="relative w-28 h-28 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-black shadow-lg shadow-indigo-100 border-4 border-white">
              {childData.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-black text-slate-800 mt-6 tracking-tight">{childData.name}</h2>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black border border-indigo-100">
                العمر: {childData.age} سنوات
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-black border flex items-center gap-1 ${childData.gender === 'female' ? 'bg-rose-50 text-rose-500 border-rose-100' : 'bg-blue-50 text-blue-500 border-blue-100'}`}>
                {childData.gender === 'female' ? <Venus size={12} /> : <Mars size={12} />}
                {childData.gender === 'female' ? 'بنت' : 'ولد'}
              </span>
            </div>

            <div className="relative inline-flex items-center group mt-4">
              <div className="absolute -inset-px bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-sm opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative flex items-center gap-3 bg-white px-5 py-2 rounded-full border border-slate-100 shadow-sm">
                <div className="flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-full text-white shadow-lg shadow-indigo-200">
                  <Trophy size={14} className="animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter leading-none">ترتيب الطفل</span>
                  <span className="text-lg font-black text-slate-800 leading-none">
                    <span className="text-indigo-600 text-sm">#</span>{rank}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 text-right border-t border-slate-50 pt-6">
              <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-rose-500 shadow-sm"><CreditCard size={16} /></div>
                <div>
                  <p className="text-[9px] text-slate-400 font-black uppercase">الرقم القومي</p>
                  <p className="font-black text-slate-700 text-xs" dir="ltr">{childData.nationalId || '----------'}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Parent Button */}
          <button
            onClick={() => {
              const parent = parentsData.find(p => p.id === childData.parentId);
              navigate(`/parent-profile/${childData.parentId ?? ''}`, {
                state: {
                  parentName: childData.parent,
                  parentPhone: parent?.phone ?? childData.parentPhone ?? '',
                  children: childrenData.filter(c => c.parentId === childData.parentId),
                  watchedVideos: parent?.watchedVideos ?? [],
                },
              });
            }}
            className="w-full p-4 bg-white/70 backdrop-blur-xl rounded-2xl flex items-center justify-between hover:bg-white transition-colors border border-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all text-indigo-600">
                <User size={18} />
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-bold mb-1">ولي الأمر</p>
                <p className="text-sm font-black text-slate-700 group-hover:text-indigo-600 transition-colors">{childData.parent}</p>
              </div>
            </div>
            <ChevronLeft size={16} className="text-slate-300 group-hover:text-indigo-600" />
          </button>

          {/* Medications Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            className="bg-white/70 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-white flex flex-col min-h-[200px]"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 text-indigo-600">
                <Pill size={18} className="text-indigo-500" /> الجدول الدوائي اليومي
              </h3>
              <span className="text-[10px] bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-bold border border-indigo-100 flex items-center gap-1">
                <AlertCircle size={12} /> يحتاج إشراف
              </span>
            </div>

            <div className="space-y-3 mb-8 max-h-[280px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {meds.length > 0 ? (
                  meds.map((med, index) => (
                    <motion.div
                      key={`${med}-${index}`}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="group p-4 bg-indigo-50/30 hover:bg-white hover:shadow-md hover:shadow-indigo-500/5 rounded-2xl border border-indigo-100/50 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-indigo-500 shadow-sm">
                            <Clock size={14} />
                          </div>
                          <p className="text-sm font-black text-slate-700">{med}</p>
                        </div>
                        <span className="text-[10px] px-2 py-1 rounded-lg bg-amber-50 text-[#8B572A] font-black border border-amber-100">
                          جرعة يومية
                        </span>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 flex items-center gap-3"
                  >
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                      <ShieldCheck size={14} />
                    </div>
                    <p className="text-sm font-bold text-slate-400 italic">السجل الدوائي: خالي</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-auto pt-6 border-t border-slate-50">
              <p className="text-xs font-bold text-slate-400">
                هذة البيانات للعرض فقط              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Skills and Videos */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/70 backdrop-blur-xl p-10 rounded-[3rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-white">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600"><Target size={24} /></div>
              <h3 className="text-xl font-black text-slate-800">مؤشرات التقدم والمهارة</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white md:col-span-2">
                <p className="text-xs font-bold text-white/80 mb-1">إجمالي النقاط المحققة</p>
                <p className="text-3xl font-black">{totalPoints} نقطة</p>
              </div>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white">
                <p className="text-xs font-bold text-white/80 mb-1">أفضل مهارة</p>
                <p className="text-base font-black mb-1">{topSkill.label}</p>
                <p className="text-2xl font-black">{topSkill.totalPoints} نقطة</p>
              </div>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                <div className="flex justify-between items-start mb-1">
                  <p className="text-xs font-bold text-white/80">ساعات الاستخدام</p>
                  <Timer size={16} className="text-white/80" />
                </div>
                <p className="text-3xl font-black">{childData.usageHours || 0}</p>
                <p className="text-xs font-bold text-white/80 mt-1">ساعة تفاعل</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {skillsData.map((skill, i) => (
                <div key={i} className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100/50 hover:bg-white hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-black text-slate-700 text-lg">{skill.label}</h4>
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm border border-slate-50 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <Target size={20} />
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-indigo-700">{skill.totalPoints}</span>
                    <span className="text-xs font-bold text-slate-400">نقطة</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Child's Progress Summary or another section could go here if needed, 
              but for now we'll leave the skills section to take more focus. */}
        </div>
      </div>
    </div>
  );
};

export default ChildProfile;