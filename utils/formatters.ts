import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

const capitalizeMonth = (str: string) => {
  return str.replace('.', '').split(' ').map((word, i) => {
    if (i === 1) return word.charAt(0).toUpperCase() + word.slice(1)
      return word
  }).join(' ')
}

export const formatDateHeader = (dateStr: string | undefined) => {
  if (!dateStr) return '-'
  const formatted = format(new Date(dateStr), 'dd MMM yyyy', { locale:ru });
  return capitalizeMonth(formatted)
}

export const formatDateFull = (dateStr: string | undefined) => {
  if (!dateStr || dateStr === '-') return dateStr || '-'

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  const formatted = format(date, 'dd MMM yyyy', { locale: ru })
  return capitalizeMonth(formatted).split(' ').join(' / ')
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