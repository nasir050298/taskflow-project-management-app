import { ButtonHTMLAttributes } from 'react';
import { clsx } from '../../utils/clsx';
export function Button({className='', variant='primary', ...props}: ButtonHTMLAttributes<HTMLButtonElement> & {variant?:'primary'|'secondary'|'ghost'|'danger'}) {
  const styles={primary:'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-600/20',secondary:'bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700',ghost:'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',danger:'bg-rose-600 text-white hover:bg-rose-700'};
  return <button className={clsx('inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-60',styles[variant],className)} {...props}/>;
}
