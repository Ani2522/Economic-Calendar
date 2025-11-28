"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import JapanFlag from "@/svgs/jp 1.png";
import LeftArrow from "@/svgs/Buttons.png";
import RightArrow from "@/svgs/Component 2.png";
import MonthCaret from "@/svgs/Up.png";
import YearCaret from "@/svgs/Down.png";
import styles from "./EventTable.module.css";

const rows = Array.from({ length: 5 }).map(() => ({
  time: "12:00",
  country: "JPN",
  event: "BoJ Monetary Policy Meeting Minutes",
}));

const months = [
  { label: "January", value: 0 },
  { label: "February", value: 1 },
  { label: "March", value: 2 },
  { label: "April", value: 3 },
  { label: "May", value: 4 },
  { label: "June", value: 5 },
  { label: "July", value: 6 },
  { label: "August", value: 7 },
  { label: "September", value: 8 },
  { label: "October", value: 9 },
  { label: "November", value: 10 },
  { label: "December", value: 11 },
];

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type CalendarDay = {
  label: number;
  type: "prev" | "current" | "next";
};

export function EventTable() {
  const today = useMemo(() => new Date(), []);
  const [selectedMonth, setSelectedMonth] = useState(3); // April
  const [selectedYear, setSelectedYear] = useState(2021);
  const [isMonthOpen, setIsMonthOpen] = useState(false);
  const monthSelectId = useId();
  const monthDropdownId = useId();
  const yearSelectId = useId();
  const monthWrapperRef = useRef<HTMLDivElement | null>(null);

  const yearOptions = useMemo(() => {
    const start = today.getFullYear() - 2;
    const base = Array.from({ length: 6 }, (_, idx) => start + idx);
    if (!base.includes(selectedYear)) {
      base.push(selectedYear);
    }
    return base.sort((a, b) => a - b);
  }, [selectedYear, today]);

  const calendarDays = useMemo<CalendarDay[]>(() => {
    const firstDayOfMonth = new Date(selectedYear, selectedMonth, 1);
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(selectedYear, selectedMonth, 0).getDate();
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

    const days: CalendarDay[] = [];

    for (let i = startOffset; i > 0; i -= 1) {
      days.push({ label: daysInPrevMonth - i + 1, type: "prev" });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      days.push({ label: day, type: "current" });
    }

    let nextDay = 1;
    while (days.length % 7 !== 0) {
      days.push({ label: nextDay, type: "next" });
      nextDay += 1;
    }

    return days;
  }, [selectedMonth, selectedYear]);

  const handlePrevMonth = () => {
    setSelectedMonth((prev) => {
      if (prev === 0) {
        setSelectedYear((year) => year - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setSelectedMonth((prev) => {
      if (prev === 11) {
        setSelectedYear((year) => year + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const handleMonthSelect = (value: number) => {
    setSelectedMonth(value);
    setIsMonthOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (monthWrapperRef.current && !monthWrapperRef.current.contains(event.target as Node)) {
        setIsMonthOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleYearChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedYear(parseInt(event.target.value, 10));
  };

  const dayClassName = (day: CalendarDay) => {
    const classes = [styles.day];
    if (day.type !== "current") {
      classes.push(styles.dayMuted);
    }

    const isToday =
      day.type === "current" &&
      selectedYear === today.getFullYear() &&
      selectedMonth === today.getMonth() &&
      day.label === today.getDate();

    if (isToday) {
      classes.push(styles.dayActive);
    }

    return classes.join(" ");
  };

  return (
    <div className={styles.section}>
      <div className={styles.wrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Time (IST)</th>
              <th>Country</th>
              <th>Event</th>
            </tr>
          </thead>
          <tbody className={styles.body}>
            {rows.map((row, idx) => (
              <tr key={`${row.time}-${idx}`} className={styles.row}>
                <td className={styles.time}>{row.time}</td>
                <td className={styles.country}>
                  <Image
                    src={JapanFlag}
                    alt="Japan flag"
                    className={styles.flag}
                    width={24}
                    height={16}
                  />
                  {row.country}
                </td>
                <td className={styles.event}>{row.event}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.calendarCard}>
        <div className={styles.calendarHeader}>
          <button
            className={styles.navButton}
            aria-label="Previous month"
            type="button"
            onClick={handlePrevMonth}
          >
            <Image src={LeftArrow} alt="" aria-hidden="true" />
          </button>
          <div className={styles.selectorGroup}>
            <div
              className={`${styles.selectWrapper} ${styles.selectMonthWrapper}`}
              ref={monthWrapperRef}
            >
              <label className={styles.visuallyHidden} htmlFor={monthSelectId}>
                Select month
              </label>
              <button
                id={monthSelectId}
                className={`${styles.select} ${styles.selectMonth}`}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isMonthOpen}
                aria-controls={monthDropdownId}
                onClick={() => setIsMonthOpen((prev) => !prev)}
              >
                {months.find((month) => month.value === selectedMonth)?.label}
              </button>
              <span className={styles.selectorCaret} aria-hidden="true">
                <Image src={MonthCaret} alt="" aria-hidden="true" />
              </span>
              {isMonthOpen && (
                <div
                  id={monthDropdownId}
                  className={styles.monthDropdown}
                  role="listbox"
                  aria-label="Months"
                >
                  {months.map((month) => (
                    <button
                      key={month.value}
                      type="button"
                      className={`${styles.monthOption} ${
                        month.value === selectedMonth ? styles.monthOptionActive : ""
                      }`}
                      onClick={() => handleMonthSelect(month.value)}
                    >
                      {month.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className={styles.selectWrapper}>
              <label className={styles.visuallyHidden} htmlFor={yearSelectId}>
                Select year
              </label>
              <select
                id={yearSelectId}
                className={`${styles.select} ${styles.selectYear}`}
                value={selectedYear}
                onChange={handleYearChange}
              >
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <span className={styles.selectorCaret} aria-hidden="true">
                <Image src={YearCaret} alt="" aria-hidden="true" />
              </span>
            </div>
          </div>
          <button
            className={styles.navButton}
            aria-label="Next month"
            type="button"
            onClick={handleNextMonth}
          >
            <Image src={RightArrow} alt="" aria-hidden="true" />
          </button>
        </div>
        <div className={styles.calendarBody}>
          <div className={styles.weekdays}>
            {weekdays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className={styles.days}>
            {calendarDays.map((day, idx) => (
              <span key={`${day.type}-${day.label}-${idx}`} className={dayClassName(day)}>
                {day.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

