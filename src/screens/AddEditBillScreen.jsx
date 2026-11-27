import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Minus, Plus, Calendar } from 'lucide-react';
import { CATEGORIES } from '../utils/categories';
import CategoryIcon from '../components/CategoryIcon';
import { getTodayStr } from '../utils/dateLogic';

export default function AddEditBillScreen({ editingBill, onBack, onSave }) {
  const [category, setCategory] = useState('Mobile Recharge');
  const [customCategory, setCustomCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [startDate, setStartDate] = useState(getTodayStr());
  const [cycleValue, setCycleValue] = useState(28);
  const [cycleUnit, setCycleUnit] = useState('days');

  useEffect(() => {
    if (editingBill) {
      const isPreset = CATEGORIES.some((c) => c.id === editingBill.category);
      setCategory(isPreset ? editingBill.category : 'Custom');
      setCustomCategory(isPreset ? '' : editingBill.category);
      setTitle(editingBill.title || '');
      setDescription(editingBill.description || '');
      setAmount(editingBill.amount ? String(editingBill.amount) : '');
      setStartDate(editingBill.lastPaidDate || getTodayStr());
      setCycleValue(editingBill.cycleValue || 28);
      setCycleUnit(editingBill.cycleUnit || 'days');
    } else {
      setCategory('Mobile Recharge');
      setCustomCategory('');
      setTitle('');
      setDescription('');
      setAmount('');
      setStartDate(getTodayStr());
      setCycleValue(28);
      setCycleUnit('days');
    }
  }, [editingBill]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const finalCat = category === 'Custom' && customCategory.trim() ? customCategory.trim() : category;
    onSave({
      id: editingBill?.id,
      category: finalCat,
      title: title.trim(),
      description: description.trim(),
      amount: amount ? Number(amount) : 0,
      lastPaidDate: startDate,
      cycleValue: Math.max(1, Number(cycleValue) || 1),
      cycleUnit
    });
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between pt-1">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-9 h-9 rounded-2xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-200"
        >
          <ArrowLeft size={18} />
        </motion.button>
        <h1 className="text-base font-extrabold text-slate-900 dark:text-white">
          {editingBill ? 'Edit Bill' : 'Add Bill'}
        </h1>
        <div className="w-9" />
      </header>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Category 2x3 Grid */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-200">Select Category</label>
          <div className="grid grid-cols-2 gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-2xl p-3 flex flex-col items-center justify-center gap-1.5 transition-all ${
                    active
                      ? 'glass-card ring-2 ring-indigo-500 bg-indigo-500/15'
                      : 'glass-card opacity-85'
                  }`}
                >
                  <CategoryIcon category={cat.id} size={18} className="w-9 h-9" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{cat.label}</span>
                </motion.button>
              );
            })}
          </div>
          {category === 'Custom' && (
            <input
              type="text"
              placeholder="Enter custom category..."
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="w-full soft-pill rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          )}
        </div>

        {/* Inputs */}
        <div className="glass-card rounded-[26px] p-4 space-y-3.5">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5 block">
              Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Jio Recharge / Electricity Bill"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full soft-pill rounded-2xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5 block">
              Description (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g., 28 Days Plan • Jio"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full soft-pill rounded-2xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5 block">
                Amount (Optional)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-sm font-bold text-slate-500">₹</span>
                <input
                  type="number"
                  placeholder="299"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full soft-pill rounded-2xl pl-8 pr-3 py-2.5 text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5 flex items-center gap-1">
                <Calendar size={12} className="text-indigo-500" /> Paid / Start Date
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full soft-pill rounded-2xl px-3 py-2.5 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
          </div>

          {/* Repeat Every */}
          <div className="space-y-2.5 pt-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">Repeat Every</label>
            <div className="soft-pill p-1 rounded-2xl grid grid-cols-3 gap-1">
              {['days', 'months', 'years'].map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setCycleUnit(unit)}
                  className={`py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                    cycleUnit === unit ? 'tactile-btn text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>

            {/* Stepper */}
            <div className="soft-pill rounded-2xl p-1.5 flex items-center justify-between">
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => setCycleValue((v) => Math.max(1, Number(v) - 1))}
                className="w-10 h-10 rounded-xl tactile-btn-soft flex items-center justify-center text-slate-700 dark:text-white"
              >
                <Minus size={16} />
              </motion.button>
              <input
                type="number"
                min="1"
                max="999"
                value={cycleValue}
                onChange={(e) => setCycleValue(e.target.value)}
                className="w-20 text-center bg-transparent text-lg font-extrabold text-slate-900 dark:text-white focus:outline-none"
              />
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => setCycleValue((v) => Number(v) + 1)}
                className="w-10 h-10 rounded-xl tactile-btn-soft flex items-center justify-center text-slate-700 dark:text-white"
              >
                <Plus size={16} />
              </motion.button>
            </div>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full tactile-btn py-3.5 rounded-2xl font-bold text-sm text-white"
        >
          {editingBill ? 'Update Bill' : 'Save Bill'}
        </motion.button>
      </form>
    </div>
  );
}
