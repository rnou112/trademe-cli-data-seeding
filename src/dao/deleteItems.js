import chalk from 'chalk';
import db from './dbConnection.js'
import {Item} from '../models/item.js'

export async function deleteItems(items){
    let isDone=false;
    try {
        const dbInstance= await db.connect(); 
        if(dbInstance==null || dbInstance==undefined) return false;

        const result = await Item.deleteMany({})
        if(result) isDone=true;    

    } catch (err) {
        console.error(chalk.red.bold('Error while deleting items from db:'), err.message);
    } finally {
        await db.disconnect();
        return isDone;
    }
}