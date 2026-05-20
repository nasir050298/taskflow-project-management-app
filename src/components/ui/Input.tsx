import { InputHTMLAttributes, forwardRef } from 'react';
import { clsx } from '../../utils/clsx';
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({className='',...props},ref)=><input ref={ref} className={clsx('w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white',className)} {...props}/>);
