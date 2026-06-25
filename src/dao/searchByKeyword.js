import db from './dbConnection.js'
import {Item} from '../models/item.js'

export async function searchByKeyword(keyword){
    let isDone=false;
    let items=null;

    try {
        const dbInstance= await db.connect(); 
        if(dbInstance==null || dbInstance==undefined) return {isDone};

        const results = await Item.find(
            { $text: { $search: keyword } },
            { score: { $meta: "textScore" } }
        )
       .sort({ score: { $meta: "textScore" } })
       .exec();

        if(results) {
            items=results
            isDone=true;    
        }

    } catch (err) {
        console.error('Error searching items from db:', err.message);
    } finally {
        await db.disconnect();
        return {isDone, items};
    }
}