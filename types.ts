export type Priority='high'|'medium'|'low'
export type Kind='tasks'|'goals'|'journal'|'dreams'|'letters'|'timeline'|'transactions'|'reviews'|'routines'|'vision'|'challenges'|'memories'
export interface BaseRecord { id:string; title:string; notes:string; date:string; category:string; createdAt:string; updatedAt:string; [key:string]:unknown }
export interface Task extends BaseRecord { completed:boolean; priority:Priority; completedAt?:string; dueTime?:string; repeat?:string }
export interface Habit { id:string; title:string; color:string; days:number[]; createdAt:string; completions:string[] }
export interface Goal extends BaseRecord { progress:number; startDate:string; endDate:string; status:string; steps:string[] }
export interface Checkin { date:string; mood:string; energy:number; note:string }
export interface Transaction extends BaseRecord { amount:number; type:'income'|'expense'|'saving'; date:string }
export interface FocusSession { id:string; date:string; minutes:number; taskTitle:string; createdAt:string }
export interface XPEvent { id:string; sourceId:string; sourceType:string; points:number; date:string; label:string }
export interface BackupData { schemaVersion:number; exportedAt:string; [key:string]:unknown }
