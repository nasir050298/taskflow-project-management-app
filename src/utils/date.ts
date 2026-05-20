import { format, isBefore, parseISO } from 'date-fns';
export const niceDate=(d:string)=>format(parseISO(d),'MMM d, yyyy');
export const overdue=(d:string)=>isBefore(parseISO(d), new Date());
