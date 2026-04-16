import { format } from 'date-fns'
import { ru, enUS } from 'date-fns/locale'

const capitalizeMonth = (str: string, localeCode : string) => {
  if (!str) return '';
  if (localeCode  === 'en') return str;

  return str.replace('.', '').split(' ').map((word, i) => {
    if (i === 1) return word.charAt(0).toUpperCase() + word.slice(1)
      return word
  }).join(' ')
}

export const formatDateHeader = (dateStr: string | undefined, localeCode: string = 'ru') => {
  if (!dateStr) return '-'
  const dateLocale = localeCode === 'ru' ? ru : enUS;
  const formatted = format(new Date(dateStr), 'dd MMM yyyy', { locale: dateLocale });
  return capitalizeMonth(formatted, localeCode)
}

export const formatDateFull = (dateStr: string | undefined, localeCode: string = 'ru') => {
  if (!dateStr || dateStr === '-') return dateStr || '-'
  if (dateStr.includes(' / ')) return dateStr;

  const date = new Date(dateStr);
  
  if (isNaN(date.getTime())) return dateStr;
  
  const dateLocale = localeCode === 'ru' ? ru : enUS;
  const formatted = format(date, 'dd MMM yyyy', { locale: dateLocale });
  return capitalizeMonth(formatted, localeCode).split(' ').join(' / ');
}

export const formatDateShort = (dateStr: string | undefined) => {
  if (!dateStr || dateStr === '-') return dateStr || '-'

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  return format(date, 'MM / dd');
}

export const formatPrice = (value: number | string | undefined) => {
  if (value === undefined || value === '') return '0.00'

  const num = typeof value === 'string' ? parseFloat(value) : value;

  if (isNaN(num)) return '0.00'

  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}