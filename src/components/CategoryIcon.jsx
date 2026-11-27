import React from 'react';
import { Smartphone, Zap, Wifi, PlayCircle, Home, MoreHorizontal } from 'lucide-react';
import { getCategoryStyle } from '../utils/categories';

export default function CategoryIcon({ category, size = 18, className = '' }) {
  const style = getCategoryStyle(category);
  const key = (category || '').toLowerCase();

  let Icon = MoreHorizontal;
  if (key.includes('mobile') || key.includes('recharge')) Icon = Smartphone;
  else if (key.includes('electric')) Icon = Zap;
  else if (key.includes('broadband') || key.includes('wifi') || key.includes('fiber')) Icon = Wifi;
  else if (key.includes('sub') || key.includes('youtube') || key.includes('netflix')) Icon = PlayCircle;
  else if (key.includes('rent') || key.includes('gas') || key.includes('home')) Icon = Home;

  return (
    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${style.iconBg} ${className}`}>
      <Icon size={size} />
    </div>
  );
}

