import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Send, Users, User, Search, CheckCircle2, AlertCircle, Eye, EyeOff, X, Clock, Check, Type, AlignLeft } from 'lucide-react';
import { parentsData } from '../data/mockData';
import toast from 'react-hot-toast';

const SendNotifications = () => {
  const [recipientType, setRecipientType] = useState('all'); // 'all' or 'specific'
  const [selectedParentId, setSelectedParentId] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [selectedMsgDetails, setSelectedMsgDetails] = useState(null);

  // Load from localStorage on mount
  const [sentMessages, setSentMessages] = useState(() => {
    const saved = localStorage.getItem('notifications_history');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        to: 'الكل',
        title: 'تحديث جديد',
        msg: 'تنبيه: تم تحديث فيديوهات الشرح الجديدة، يرجى الاطلاع عليها في أقرب وقت.',
        date: '2026-05-13 10:00',
        status: 'read',
        readers: [1, 2, 3, 5],
        totalParents: parentsData.length
      },
      { id: 2, to: 'محمد علي', title: 'مراجعة تقرير', msg: 'يرجى مراجعة تقرير مهارات ياسين لشهر مايو.', date: '2026-05-12 15:30', status: 'delivered' },
      { id: 3, to: 'سارة محمود', title: 'مسابقة الأسبوع', msg: 'بدأت مسابقة أفضل طفل، يرجى تشجيع طفلك على المشاركة.', date: '2026-05-10 09:00', status: 'read' }
    ];
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('notifications_history', JSON.stringify(sentMessages));
  }, [sentMessages]);

  const filteredParents = parentsData.filter(parent =>
    parent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    parent.phone.includes(searchTerm)
  );

  const handleSend = () => {
    if (!title.trim()) {
      toast.error('يرجى كتابة عنوان التنبيه');
      return;
    }
    if (!message.trim()) {
      toast.error('يرجى كتابة نص التنبيه');
      return;
    }

    if (recipientType === 'specific' && !selectedParentId) {
      toast.error('يرجى اختيار ولي أمر');
      return;
    }

    setIsSending(true);

    setTimeout(() => {
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const recipientName = recipientType === 'all'
        ? 'الكل'
        : parentsData.find(p => p.id === selectedParentId)?.name || 'ولي أمر';

      const newMessage = {
        id: Date.now(),
        to: recipientName,
        title: title,
        msg: message,
        date: dateStr,
        status: 'sent',
        ...(recipientType === 'all' ? { readers: [], totalParents: parentsData.length } : {})
      };

      setSentMessages([newMessage, ...sentMessages]);
      setIsSending(false);
      toast.success('تم إرسال التنبيه بنجاح');
      setTitle('');
      setMessage('');
      if (recipientType === 'specific') {
        setSelectedParentId('');
        setSearchTerm('');
      }
    }, 1500);
  };

  const getReadCount = (msg) => {
    if (msg.to !== 'الكل') return null;
    return `${msg.readers?.length || 0}/${msg.totalParents || parentsData.length}`;
  };

  return (
    <div className="p-8 md:p-12 text-right bg-custom-gradient min-h-screen font-sans relative overflow-hidden" dir="rtl">
      {/* Decorative Background */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-400/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
            <Bell size={28} />
          </div>
          <div>
            <h2 className="text-4xl font-black text-indigo-950 tracking-tight">مركز التنبيهات</h2>
            <p className="text-indigo-200 text-sm mt-1 font-bold">إرسال ومتابعة الإشعارات المرسلة لأولياء الأمور</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm transition-all duration-300 ${showHistory
              ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200'
              : 'bg-white border border-indigo-100 text-indigo-600 hover:bg-indigo-50 shadow-sm'
              }`}
          >
            {showHistory ? <EyeOff size={18} /> : <Eye size={18} />}
            <span>{showHistory ? 'إخفاء السجل' : 'عرض السجل'}</span>
          </button>
        </div>
      </motion.header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 relative z-10">
        {/* Form Section */}
        <motion.div
          layout
          className={`${showHistory ? 'xl:col-span-7' : 'xl:col-span-12 max-w-4xl mx-auto w-full'} space-y-6 transition-all duration-500`}
        >
          <div className="bg-white/70 backdrop-blur-xl rounded-[40px] p-8 md:p-10 shadow-sm border border-white">
            <div className="space-y-8">
              {/* Recipient Selection */}
              <div>
                <label className="block text-lg font-black text-indigo-950 mb-6">إلى من تريد الإرسال؟</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setRecipientType('all')}
                    className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300 ${recipientType === 'all'
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200'
                      : 'bg-white/50 border-white hover:border-indigo-200 text-indigo-900'
                      }`}
                  >
                    <Users size={20} />
                    <span className="font-black">كل أولياء الأمور</span>
                  </button>

                  <button
                    onClick={() => setRecipientType('specific')}
                    className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300 ${recipientType === 'specific'
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200'
                      : 'bg-white/50 border-white hover:border-indigo-200 text-indigo-900'
                      }`}
                  >
                    <User size={20} />
                    <span className="font-black">ولي أمر معين</span>
                  </button>
                </div>
              </div>

              {/* Specific Parent Search */}
              <AnimatePresence>
                {recipientType === 'specific' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div className="relative">
                      <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400" />
                      <input
                        type="text"
                        placeholder="ابحث بالاسم أو الهاتف..."
                        className="w-full pr-12 pl-4 py-3 bg-white/50 border-2 border-white rounded-xl focus:border-indigo-400 outline-none font-bold shadow-sm transition-all text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>

                    <div className="max-h-48 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                      {filteredParents.map((parent) => (
                        <button
                          key={parent.id}
                          onClick={() => setSelectedParentId(parent.id)}
                          className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all ${selectedParentId === parent.id
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                            : 'bg-white/40 border-transparent hover:bg-white/60 text-slate-700'
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center font-black text-xs text-indigo-600">
                              {parent.name[0]}
                            </div>
                            <span className="font-black text-xs">{parent.name}</span>
                          </div>
                          {selectedParentId === parent.id && <CheckCircle2 size={16} className="text-indigo-600" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Title Input */}
              <div className="relative group">
                <label className="block text-lg font-black text-indigo-950 mb-4 flex items-center gap-2">
                  <Type size={18} className="text-indigo-500" />
                  عنوان التنبيه
                </label>
                <input
                  type="text"
                  placeholder="مثال: تحديث هام، مسابقة جديدة..."
                  className="w-full px-6 py-4 bg-white/50 border-2 border-white rounded-2xl focus:border-indigo-400 outline-none font-bold shadow-sm transition-all"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* Message Input */}
              <div>
                <label className="block text-lg font-black text-indigo-950 mb-4 flex items-center gap-2">
                  <AlignLeft size={18} className="text-indigo-500" />
                  محتوى التنبيه
                </label>
                <textarea
                  placeholder="اكتب ما تريد إرساله بالتفصيل هنا..."
                  rows="5"
                  className="w-full p-6 bg-white/50 border-2 border-white rounded-[30px] focus:border-indigo-400 outline-none font-bold shadow-sm transition-all resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              {/* Action Button */}
              <button
                onClick={handleSend}
                disabled={isSending}
                className={`w-full py-4 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-3 transition-all ${isSending
                  ? 'bg-indigo-400 cursor-not-allowed text-white/80'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-indigo-200'
                  }`}
              >
                {isSending ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>جاري الإرسال...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>إرسال التنبيه الآن</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* History Section */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ opacity: 0, x: -50, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 'auto' }}
              exit={{ opacity: 0, x: -50, width: 0 }}
              className="xl:col-span-5"
            >
              <div className="bg-white/70 backdrop-blur-xl rounded-[40px] p-8 shadow-sm border border-white flex flex-col h-full sticky top-8 max-h-[85vh]">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-black text-indigo-950">سجل الرسائل</h3>
                  <button onClick={() => setShowHistory(false)} className="text-slate-400 hover:text-slate-600">
                    <EyeOff size={20} />
                  </button>
                </div>

                <div className="space-y-4 overflow-y-auto pr-2 flex-1 custom-scrollbar">
                  {sentMessages.slice(0, 10).map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => setSelectedMsgDetails(msg)}
                      className={`p-5 rounded-3xl bg-white border border-indigo-50 hover:border-indigo-200 transition-all shadow-sm group relative cursor-pointer`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${msg.to === 'الكل' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                            {msg.to === 'الكل' ? <Users size={16} /> : <User size={16} />}
                          </div>
                          <div>
                            <p className="text-xs font-black text-slate-900">{msg.to}</p>
                            <p className="text-[10px] text-slate-400 font-bold">{msg.date}</p>
                          </div>
                        </div>

                        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[9px] font-black ${msg.status === 'read' ? 'bg-emerald-50 text-emerald-600' :
                          msg.status === 'delivered' ? 'bg-blue-50 text-blue-600' :
                            'bg-amber-50 text-amber-600'
                          }`}>
                          {msg.to === 'الكل' ? (
                            <span className="flex items-center gap-1">
                              <Check size={10} />
                              {getReadCount(msg)}
                            </span>
                          ) : (
                            <>
                              <div className={`w-1.5 h-1.5 rounded-full ${msg.status === 'read' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                              {msg.status === 'read' ? 'تمت القراءة' : 'تم الاستلام'}
                            </>
                          )}
                        </div>
                      </div>
                      <h4 className="text-sm font-black text-indigo-900 mb-1">{msg.title}</h4>
                      <p className="text-xs text-slate-500 font-bold leading-relaxed line-clamp-1">{msg.msg}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedMsgDetails && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[40px] p-8 w-full max-w-2xl shadow-2xl relative overflow-hidden"
            >
              <button
                onClick={() => setSelectedMsgDetails(null)}
                className="absolute top-6 left-6 text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-2xl ${selectedMsgDetails.to === 'الكل' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                  {selectedMsgDetails.to === 'الكل' ? <Users size={32} /> : <User size={32} />}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-indigo-950">{selectedMsgDetails.to === 'الكل' ? 'تفاصيل التنبيه الجماعي' : `تنبيه إلى: ${selectedMsgDetails.to}`}</h3>
                  <p className="text-slate-400 text-sm font-bold">تاريخ الإرسال: {selectedMsgDetails.date}</p>
                </div>
              </div>

              <div className="space-y-6 mb-8">
                <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
                  <h4 className="text-xs font-black text-indigo-400 uppercase tracking-wider mb-2">عنوان التنبيه</h4>
                  <p className="text-indigo-900 font-black text-lg">{selectedMsgDetails.title}</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">محتوى التنبيه</h4>
                  <p className="text-slate-800 font-bold leading-relaxed">{selectedMsgDetails.msg}</p>
                </div>
              </div>

              {selectedMsgDetails.to === 'الكل' && (
                <>
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-emerald-600 font-black text-sm">شاهدوا الرسالة</span>
                        <CheckCircle2 size={20} className="text-emerald-500" />
                      </div>
                      <span className="text-3xl font-black text-emerald-700">{selectedMsgDetails.readers?.length || 0}</span>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-500 font-black text-sm">لم يشاهدوا بعد</span>
                        <Clock size={20} className="text-slate-400" />
                      </div>
                      <span className="text-3xl font-black text-slate-700">
                        {(selectedMsgDetails.totalParents || parentsData.length) - (selectedMsgDetails.readers?.length || 0)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-black text-indigo-950 flex items-center gap-2">
                      <Users size={18} />
                      <span>قائمة أولياء الأمور وحالة القراءة</span>
                    </h4>
                    <div className="max-h-60 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                      {parentsData.map((parent) => {
                        const hasRead = selectedMsgDetails.readers?.includes(parent.id);
                        return (
                          <div key={parent.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-600">
                                {parent.name[0]}
                              </div>
                              <div>
                                <p className="font-black text-sm text-slate-800">{parent.name}</p>
                                <p className="text-xs text-slate-400 font-bold">{parent.phone}</p>
                              </div>
                            </div>
                            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black ${hasRead ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                              }`}>
                              {hasRead ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                              {hasRead ? 'تمت القراءة' : 'لم يقرأ بعد'}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SendNotifications;
