import {searchByKeyword} from '../dao/searchByKeyword.js'

export async function searchItems(keyword) {
    try{     
        const {isDone,items}=await searchByKeyword(keyword)
        if(isDone && items) console.log(`${items.length} item(s) found as a result of your Search`)
        const response = {items: items};
        return response
    } 
    catch (err) {
      console.error(`❌ Getting items failed: ${err.message}`);
    }
}


export function validateInput(req, res, next) {
  try {
    const { keyword } = req.query;

    // Check if keyword is missing or empty
    if (typeof keyword !== 'string' || keyword.trim().length === 0) {
            return res.status(400).json({
                error: 'Query parameter "keyword" is required and must be a non-empty string.'
            });
        }       
    next();
  }
  catch(err){
    return res.status(500).json({ error: 'Internal server error.' });
  }
}
