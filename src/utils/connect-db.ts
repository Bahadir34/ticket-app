// veritabanina baglanicak
// zaten mevcut bir baglanti varsa baglantiyi caache e aticak fonksiyon tekrar cagirildiginda zaten cache'de mevcut bir baglanti varsa yenisini olusturmak yerine cache dekini alicak

import mongoose from "mongoose";

// veritabani urli
const url = process.env.DB_URL;

// mevcut baglantiyi tutacagimiz nesne
const cached: {
  connection?: typeof mongoose;
  promise?: Promise<typeof mongoose>;
} = {};

async function connectMongo(): Promise<typeof mongoose> {
  if (!url) throw new Error("Bağlantı URL'i alınamadı. Kontrol ediniz!");

  if (cached.connection) {
    return cached.connection;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(url, opts);
  }

  // mevcut db promimse baglanmaya calis

  try {
    cached.connection = await cached.promise;
  } catch (error) {
    cached.promise = undefined;
    throw error;
  }

  return cached.connection;
}

export default connectMongo;
