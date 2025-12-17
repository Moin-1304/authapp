import mongoose from 'mongoose';

declare global {
  // eslint-disable-next-line no-var
  var mongooseGlobal: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is not set. Please define it in your environment variables.');
}

if (!global.mongooseGlobal) {
  global.mongooseGlobal = { conn: null, promise: null };
}

export default async function dbConnect() {
  if (global.mongooseGlobal?.conn) {
    return global.mongooseGlobal.conn;
  }
  if (!global.mongooseGlobal?.promise) {
    const opts: Parameters<typeof mongoose.connect>[1] = {
      bufferCommands: false,
    };
    global.mongooseGlobal!.promise = mongoose.connect(MONGODB_URI, opts);
  }
  global.mongooseGlobal!.conn = await global.mongooseGlobal!.promise;
  return global.mongooseGlobal!.conn;
}


