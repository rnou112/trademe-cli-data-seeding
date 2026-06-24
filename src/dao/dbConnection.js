import mongoose from 'mongoose';

// Internal connection promise holder
let clientInstance = null;

function validateUri(uri) {
  if (typeof uri !== 'string' || uri.trim().length === 0) {
    throw new Error('Invalid MongoDB URI. It must be a non-empty string.');
  }
}

async function connect () {
  const uri = process.env.MONGO_URI;
  const db=process.env.MONGO_DATABASE || 'auction-db'

  validateUri(`${uri}/${db}`);

  // If connection already exists, return it
  if (clientInstance) {
    return clientInstance;
  }

  // Otherwise create connection only once
  clientInstance = mongoose
    .connect(uri, {
      maxPoolSize: 10,       
      serverSelectionTimeoutMS: 10000, 
    })
    .then((conn) => {
      return conn;
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err.message);
      clientInstance = null; // allow retry on next call
      //throw err;
    });

  return clientInstance;
}


async function disconnect() {
    try {
    if (clientInstance) {
      await mongoose.connection.close();
      clientInstance = null;
    }
  } catch (err) {
    console.error("Error closing MongoDB:", err.message);
  }
}

export default {connect, disconnect}