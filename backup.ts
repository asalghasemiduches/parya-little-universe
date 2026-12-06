import {db} from '../../db/database'
const tables=['tasks','habits','goals','checkins','journal','dreams','letters','timeline','transactions','focus','xp','reviews','routines','vision','challenges','memories'] as const
export async function exportBackup(){
 const data:Record<string,unknown>={schemaVersion:2,exportedAt:new Date().toISOString()}
 for(const t of tables)data[t]=await db.table(t).toArray()
 const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob)
 const a=document.createElement('a');a.href=url;a.download=`pariya-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url)
}
export async function importBackup(file:File){
 const data=JSON.parse(await file.text()) as Record<string,unknown>
 if(![1,2].includes(Number(data.schemaVersion))||!Array.isArray(data.tasks)||!Array.isArray(data.habits))throw new Error('فایل پشتیبان معتبر نیست.')
 await db.transaction('rw',...tables.map(t=>db.table(t)),async()=>{for(const t of tables){await db.table(t).clear();const rows=data[t];if(Array.isArray(rows)&&rows.length)await db.table(t).bulkAdd(rows)}})
}
