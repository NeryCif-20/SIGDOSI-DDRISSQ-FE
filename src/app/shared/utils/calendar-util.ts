import { BrnCalendarI18n, provideBrnCalendarI18n } from '@spartan-ng/brain/calendar';

const WEEKDAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const MONTHS: ReturnType<BrnCalendarI18n['months']> = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export const CALENDAR_I18N_PROVIDER = provideBrnCalendarI18n({
  formatWeekdayName: (index) => WEEKDAYS[index].slice(0, 2),
  labelWeekday: (index) => WEEKDAYS[index],
  months: () => MONTHS,
  formatMonth: (month) => MONTHS[month].slice(0, 3),
  years: () => {
    const firstYear = new Date().getFullYear() - 100;
    return Array.from({ length: 101 }, (_, index) => firstYear + index);
  },
  formatHeader: (month, year) => `${MONTHS[month]} de ${year}`,
  labelPrevious: () => 'Mes anterior',
  labelNext: () => 'Mes siguiente',
});
