import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ReservationForm({ onSubmit, loading = false, error = null }) {
  const [formData, setFormData] = useState({
    guestOneName: '',
    guestTwoName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '2',
    occasion: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const occasions = [
    'Anniversary',
    'Birthday',
    'Engagement',
    'Date Night',
    'Proposal',
    'Honeymoon',
    'Other'
  ];

  const timeSlots = [
    '5:00 PM',
    '5:30 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM',
    '9:30 PM'
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.guestOneName.trim()) {
      newErrors.guestOneName = 'First guest name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }

    if (!formData.time) {
      newErrors.time = 'Please select a time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (onSubmit) {
        await onSubmit(formData);
      }
      setIsSubmitted(true);
    }
  };

  const inputClasses = (fieldName) => `
    w-full px-5 py-4 
    bg-white/10 backdrop-blur-xl 
    border border-white/20 
    rounded-3xl 
    text-white placeholder-white/50
    font-['Inter',sans-serif]
    transition-all duration-300
    focus:outline-none focus:border-[#6DD5ED]/60 focus:bg-white/15
    focus:shadow-[0_0_30px_rgba(109,213,237,0.2)]
    ${errors[fieldName] ? 'border-red-400/60' : ''}
    ${focusedField === fieldName ? 'scale-[1.01]' : ''}
  `;

  const labelClasses = `
    block text-sm font-medium text-white/80 mb-2
    font-['Playfair_Display',serif] tracking-wide
  `;

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative p-10 md:p-14 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_8px_60px_rgba(109,213,237,0.15)] text-center"
      >
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#6DD5ED]/10 via-transparent to-[#224E73]/10 pointer-events-none" />
        
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#6DD5ED] to-[#224E73] flex items-center justify-center"
        >
          <Icon name="Check" className="w-10 h-10 text-white" />
        </motion.div>

        <h3 className="text-3xl md:text-4xl font-['Playfair_Display',serif] text-white mb-4">
          Reservation Confirmed
        </h3>
        
        <p className="text-white/70 font-['Inter',sans-serif] mb-6 max-w-md mx-auto">
          Thank you for choosing Azure Catch. We've sent a confirmation to {formData.email}. 
          We look forward to hosting your special evening.
        </p>

        <div className="bg-white/5 rounded-2xl p-6 mb-8 text-left max-w-sm mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Icon name="Calendar" className="w-5 h-5 text-[#6DD5ED]" />
            <span className="text-white/90 font-['Inter',sans-serif]">{formData.date}</span>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <Icon name="Clock" className="w-5 h-5 text-[#6DD5ED]" />
            <span className="text-white/90 font-['Inter',sans-serif]">{formData.time}</span>
          </div>
          <div className="flex items-center gap-3">
            <Icon name="Users" className="w-5 h-5 text-[#6DD5ED]" />
            <span className="text-white/90 font-['Inter',sans-serif]">{formData.partySize} Guests</span>
          </div>
        </div>

        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              guestOneName: '',
              guestTwoName: '',
              email: '',
              phone: '',
              date: '',
              time: '',
              partySize: '2',
              occasion: '',
              specialRequests: ''
            });
          }}
          className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white font-['Inter',sans-serif] transition-all duration-300 hover:scale-105"
        >
          Make Another Reservation
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <div className="relative p-8 md:p-12 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_8px_60px_rgba(109,213,237,0.15)]">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#6DD5ED]/5 via-transparent to-[#224E73]/5 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#6DD5ED]/40 to-transparent" />

        <div className="relative">
          <div className="text-center mb-10">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6DD5ED]/10 border border-[#6DD5ED]/20 mb-4"
            >
              <Icon name="Waves" className="w-4 h-4 text-[#6DD5ED]" />
              <span className="text-sm text-[#6DD5ED] font-['Inter',sans-serif]">Table for Two</span>
            </motion.div>
            
            <h2 className="text-3xl md:text-4xl font-['Playfair_Display',serif] text-white mb-3">
              Reserve Your Evening
            </h2>
            <p className="text-white/60 font-['Inter',sans-serif] max-w-md mx-auto">
              Create unforgettable memories at Azure Catch with fresh seafood and ocean views
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-400/30 flex items-center gap-3"
              >
                <Icon name="AlertCircle" className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span className="text-red-300 font-['Inter',sans-serif] text-sm">{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className={labelClasses}>
                  <Icon name="User" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                  Your Name *
                </label>
                <input
                  type="text"
                  name="guestOneName"
                  value={formData.guestOneName}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('guestOneName')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your name"
                  className={inputClasses('guestOneName')}
                />
                {errors.guestOneName && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-3 h-3" />
                    {errors.guestOneName}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
              >
                <label className={labelClasses}>
                  <Icon name="Heart" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                  Partner's Name
                </label>
                <input
                  type="text"
                  name="guestTwoName"
                  value={formData.guestTwoName}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('guestTwoName')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter partner's name"
                  className={inputClasses('guestTwoName')}
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className={labelClasses}>
                  <Icon name="Mail" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="your@email.com"
                  className={inputClasses('email')}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-3 h-3" />
                    {errors.email}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 }}
              >
                <label className={labelClasses}>
                  <Icon name="Phone" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="+1 (555) 000-0000"
                  className={inputClasses('phone')}
                />
                {errors.phone && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </motion.div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label className={labelClasses}>
                  <Icon name="Calendar" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('date')}
                  onBlur={() => setFocusedField(null)}
                  min={new Date().toISOString().split('T')[0]}
                  className={inputClasses('date')}
                />
                {errors.date && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-3 h-3" />
                    {errors.date}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                <label className={labelClasses}>
                  <Icon name="Clock" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                  Time *
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('time')}
                  onBlur={() => setFocusedField(null)}
                  className={inputClasses('time')}
                >
                  <option value="" className="bg-[#224E73] text-white">Select time</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot} className="bg-[#224E73] text-white">
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.time && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-3 h-3" />
                    {errors.time}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label className={labelClasses}>
                  <Icon name="Users" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                  Party Size
                </label>
                <select
                  name="partySize"
                  value={formData.partySize}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('partySize')}
                  onBlur={() => setFocusedField(null)}
                  className={inputClasses('partySize')}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num} className="bg-[#224E73] text-white">
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              <label className={labelClasses}>
                <Icon name="Sparkles" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                Special Occasion
              </label>
              <div className="flex flex-wrap gap-2">
                {occasions.map(occasion => (
                  <button
                    key={occasion}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, occasion }))}
                    className={`
                      px-4 py-2 rounded-full text-sm font-['Inter',sans-serif]
                      transition-all duration-300
                      ${formData.occasion === occasion
                        ? 'bg-gradient-to-r from-[#6DD5ED] to-[#224E73] text-white shadow-[0_0_20px_rgba(109,213,237,0.3)]'
                        : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white border border-white/10'
                      }
                    `}
                  >
                    {occasion}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <label className={labelClasses}>
                <Icon name="MessageSquare" className="inline w-4 h-4 mr-2 text-[#6DD5ED]" />
                Special Requests
              </label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                onFocus={() => setFocusedField('specialRequests')}
                onBlur={() => setFocusedField(null)}
                placeholder="Romantic setup, window seating, dietary requirements, surprises..."
                rows={4}
                className={`${inputClasses('specialRequests')} resize-none`}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="pt-4"
            >
              <button
                type="submit"
                disabled={loading}
                className="
                  relative w-full py-4 px-8
                  bg-gradient-to-r from-[#6DD5ED] via-[#4BC0D9] to-[#224E73]
                  rounded-full
                  text-white font-['Playfair_Display',serif] text-lg tracking-wide
                  transition-all duration-500
                  hover:shadow-[0_0_40px_rgba(109,213,237,0.4)]
                  hover:scale-[1.02]
                  active:scale-[0.98]
                  disabled:opacity-60 disabled:cursor-not-allowed
                  overflow-hidden
                  group
                "
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    >
                      <Icon name="Waves" className="w-5 h-5" />
                    </motion.div>
                    Confirming Your Table...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-3">
                    <Icon name="Anchor" className="w-5 h-5" />
                    Reserve Your Table
                  </span>
                )}
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center text-white/40 text-sm font-['Inter',sans-serif] pt-2"
            >
              <Icon name="Shield" className="inline w-4 h-4 mr-1" />
              Your information is secure and will only be used for your reservation
            </motion.p>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default ReservationForm;