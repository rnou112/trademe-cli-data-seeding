import chalk from 'chalk';
import db from './dbConnection.js'
import {Item} from '../models/item.js'

export async function bulkInsertItems(items){
    let isDone=false;
    try {
        const dbInstance= await db.connect(); 
        if(dbInstance==null || dbInstance==undefined) return false;

        const result = await Item.insertMany(items, { ordered: true });
        if(result) isDone=true;     
      
    } catch (err) {
        console.error(chalk.red.bold('Error while inserting to db:'), err.message);
    } finally {
        await db.disconnect();
        return isDone
    }
}