import Dexie,{type Table} from 'dexie'
import type {Task,Habit,Goal,Checkin,Transaction,FocusSession,XPEvent,BaseRecord} from '../types'
class PariyaDB extends Dexie {
 tasks!:Table<Task,string>; habits!:Table<Habit,string>; goals!:Table<Goal,string>; checkins!:Table<Checkin,string>
 journal!:Table<BaseRecord,string>; dreams!:Table<BaseRecord,string>; letters!:Table<BaseRecord,string>; timeline!:Table<BaseRecord,string>
 transactions!:Table<Transaction,string>; focus!:Table<FocusSession,string>; xp!:Table<XPEvent,string>; reviews!:Table<BaseRecord,string>
 routines!:Table<BaseRecord,string>; vision!:Table<BaseRecord,string>; challenges!:Table<BaseRecord,string>; memories!:Table<BaseRecord,string>
 constructor(){super('pariya-little-universe');this.version(2).stores({
 tasks:'id,date,completed,category,priority',habits:'id,title',goals:'id,date,status,category',checkins:'date',
 journal:'id,date,category',dreams:'id,date,status,category',letters:'id,date,category',timeline:'id,date,category',
 transactions:'id,date,type,category',focus:'id,date',xp:'id,date,sourceId',reviews:'id,date,category',
 routines:'id,date,category',vision:'id,date,category',challenges:'id,date,category',memories:'id,date,category'
 })}
}
export const db=new PariyaDB()
export const recordTables=['journal','dreams','letters','timeline','reviews','routines','vision','challenges','memories'] as const
