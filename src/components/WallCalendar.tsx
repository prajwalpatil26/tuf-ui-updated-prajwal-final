import { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, PenLine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addMonths, subMonths, isSameDay, isAfter, isBefore } from 'date-fns';
import { getCalendarDays, type CalendarDay } from '../utils/calendar';
import './WallCalendar.css';

const MONTH_IMAGES = [
  'https://images.unsplash.com/photo-1444465693019-aa0b63924f7e?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1506744626753-eda8151a747b?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1458668383970-8ddd3927deed?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1508614999368-9260051292e5?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1483921020237-418659b8dbf9?auto=format&fit=crop&q=80&w=1200', 
  'https://images.unsplash.com/photo-1549487565-51dcb6cc4b21?auto=format&fit=crop&q=80&w=1200', 
];

const ORB_COLORS = [
  'rgba(56, 189, 248, 0.45)',
  'rgba(148, 163, 184, 0.35)',
  'rgba(74, 222, 128, 0.35)',
  'rgba(250, 204, 21, 0.35)',
  'rgba(52, 211, 153, 0.35)',
  'rgba(251, 146, 60, 0.35)',
  'rgba(244, 63, 94, 0.35)', 
  'rgba(217, 70, 239, 0.35)',
  'rgba(251, 146, 60, 0.35)',
  'rgba(234, 179, 8, 0.35)', 
  'rgba(156, 163, 175, 0.35)',
  'rgba(14, 165, 233, 0.45)'  
];

interface SelectionState {
  start: Date | null;
  end: Date | null;
}

export const WallCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selection, setSelection] = useState<SelectionState>({ start: null, end: null });
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const activeNoteKey = useMemo(() => {
    if (selection.start && selection.end) {
      if (isSameDay(selection.start, selection.end)) {
        return format(selection.start, 'yyyy-MM-dd');
      }
      return `${format(selection.start, 'yyyy-MM-dd')}_${format(selection.end, 'yyyy-MM-dd')}`;
    } else if (selection.start) {
      return format(selection.start, 'yyyy-MM-dd');
    }
    return format(currentDate, 'yyyy-MM');
  }, [selection, currentDate]);

  const monthIndex = currentDate.getMonth();
  const themeOrbColor = ORB_COLORS[monthIndex];
  const days = useMemo(() => getCalendarDays(currentDate), [currentDate]);

  const handlePrevMonth = () => {
    setDirection(-1);
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setDirection(1);
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handleDayClick = (day: CalendarDay) => {
    if (!selection.start || (selection.start && selection.end)) {
      setSelection({ start: day.date, end: null });
    } else {
      if (isBefore(day.date, selection.start)) {
        setSelection({ start: day.date, end: selection.start });
      } else {
        setSelection({ start: selection.start, end: day.date });
      }
    }
  };

  const isDateInRange = (date: Date) => {
    if (!selection.start) return false;
    
    if (selection.end) {
      return (isAfter(date, selection.start) && isBefore(date, selection.end)) ||
             isSameDay(date, selection.start) || isSameDay(date, selection.end);
    }
    
    if (hoverDate) {
      const min = isBefore(hoverDate, selection.start) ? hoverDate : selection.start;
      const max = isAfter(hoverDate, selection.start) ? hoverDate : selection.start;
      return (isAfter(date, min) && isBefore(date, max)) || isSameDay(date, min) || isSameDay(date, max);
    }
    return false;
  };

  const slideVariants = {
    enter: (dir: number) => ({ y: dir > 0 ? 40 : -40, opacity: 0, filter: "blur(8px)" }),
    center: { y: 0, opacity: 1, filter: "blur(0px)" },
    exit: (dir: number) => ({ y: dir < 0 ? 40 : -40, opacity: 0, filter: "blur(8px)" })
  };

  const imgVariants = {
    enter: () => ({ opacity: 0, scale: 1.08, filter: "blur(12px)" }),
    center: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: () => ({ opacity: 0, scale: 1.05, filter: "blur(8px)" })
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 30 } }
  };

  return (
    <div className="calendar-wrapper">
      <div className="wall-calendar">
        <div className="hero-section">
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.img 
              key={monthIndex}
              custom={direction}
              variants={imgVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              src={MONTH_IMAGES[monthIndex]} 
              alt="Calendar Hero" 
              className="hero-image"
              style={{ position: 'absolute' }}
              loading="eager"
            />
          </AnimatePresence>
          
          <div className="month-overlay"></div>
          
          <div className="controls">
            <motion.button 
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="control-btn" onClick={handlePrevMonth} aria-label="Prev">
              <ChevronLeft size={24} strokeWidth={1.5} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="control-btn" onClick={handleNextMonth} aria-label="Next">
              <ChevronRight size={24} strokeWidth={1.5} />
            </motion.button>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="hero-year"
          >
            {format(currentDate, 'yyyy')}
          </motion.div>
        </div>

        <div className="calendar-body">
          <div className="body-ambient-layer">
            <AnimatePresence mode="wait">
              <motion.div 
                 key={monthIndex}
                 className="ambient-orb orb-1"
                 initial={{ opacity: 0, scale: 0.5 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 1.5 }}
                 transition={{ duration: 1.5, ease: "easeInOut" }}
                 style={{ background: themeOrbColor }}
              />
            </AnimatePresence>
            <div className="ambient-orb orb-2"></div>
            
            <AnimatePresence mode="wait">
              <motion.div 
               key={monthIndex + 'watermark'}
               className="huge-watermark"
               initial={{ opacity: 0, y: 50, rotate: -5 }}
               animate={{ opacity: 0.04, y: 0, rotate: 0 }}
               exit={{ opacity: 0, y: -50, rotate: 5 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
              >
                {format(currentDate, 'MM')}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="body-content-layer">
            <AnimatePresence mode="wait">
              <motion.h2 
                key={monthIndex}
                className="month-title gradient-text"
                initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {format(currentDate, 'MMMM')}
              </motion.h2>
            </AnimatePresence>

            <motion.div 
              className="ui-split"
              variants={staggerContainer}
              initial="hidden"
              animate={isLoaded ? "show" : "hidden"}
            >
              <motion.div className="notes-panel" variants={staggerItem}>
                <div className="notes-header">
                  <PenLine size={14} className="notes-icon" />
                  {selection.start ? (
                    selection.end ? `Notes for Selected Range` : `Notes for ${format(selection.start, 'MMMM do')}`
                  ) : (
                    `Monthly Strategy`
                  )}
                </div>
                <textarea 
                  className="notes-input"
                  placeholder="What's the vision for this period?..."
                  value={notes[activeNoteKey] || ''}
                  onChange={(e) => setNotes(prev => ({ ...prev, [activeNoteKey]: e.target.value }))}
                  spellCheck={false}
                />
              </motion.div>

              <motion.div className="grid-section" variants={staggerItem}>
                <div className="weekdays">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(wd => (
                    <div key={wd} className="weekday">{wd}</div>
                  ))}
                </div>
                
                <AnimatePresence mode="popLayout" custom={direction}>
                  <motion.div 
                    key={monthIndex}
                    className="days-grid"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {days.map((day) => {
                      const isStart = selection.start && isSameDay(day.date, selection.start);
                      const isEnd = selection.end && isSameDay(day.date, selection.end);
                      const isHoveredLocal = hoverDate && isSameDay(day.date, hoverDate);
                      const inRange = isDateInRange(day.date);
                      
                      let classes = 'day-cell';
                      if (!day.isCurrentMonth) classes += ' other-month';
                      if (day.isToday) classes += ' is-today';
                      if (isStart || isEnd) classes += ' is-selected-node';

                      return (
                        <div 
                          key={day.dateKey} 
                          className={classes}
                          onClick={() => handleDayClick(day)}
                          onMouseEnter={() => setHoverDate(day.date)}
                          onMouseLeave={() => setHoverDate(null)}
                        >
                          {inRange && <div className={`range-bg ${isStart ? 'is-start' : ''} ${isEnd ? 'is-end' : ''}`}></div>}
                          
                          {(isStart || isEnd) && (
                            <motion.div 
                              layoutId="selectionNode"
                              className="magic-selection-bg"
                              transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            />
                          )}

                          {isHoveredLocal && !isStart && !isEnd && day.isCurrentMonth && (
                            <motion.div 
                              layoutId="hoverBubble"
                              className="magic-hover-bg"
                              transition={{ type: "spring", stiffness: 450, damping: 35 }}
                            />
                          )}
                          
                          <span style={{ position: 'relative', zIndex: 10 }}>{format(day.date, 'd')}</span>
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
