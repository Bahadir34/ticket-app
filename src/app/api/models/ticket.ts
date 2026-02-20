// veri tipi tanimla

import mongoose, { Schema } from "mongoose";

export interface ITicket {
  title: string;
  description: string;
  category: "Yazılım Sorunu" | "Donanım Sorunu" | "Bağlantı Sorunu" | "Diğer";
  priority: number;
  progress: number;
  status: "Beklemede" | "Devam Ediyor" | "Çözüldü";
}

// ticket verisi icin bir sema olusturalim
const ticketSchema = new Schema<ITicket>(
  {
    title: {
      type: String,
      required: [true, "Title alanı zorunludur."],
    },
    description: {
      type: String,
      required: [true, "Description alanı zorunludur."],
    },
    category: {
      type: String,
      enum: ["Yazılım Sorunu", "Donanım Sorunu", "Bağlantı Sorunu", "Diğer"],
      required: [true, "Category alanı zorunludur."],
    },
    priority: {
      type: Number,
      required: [true, "Priorty değeri zorunludur."],
      max: [5, "Priorty 5'den fazla olamaz."],
      min: [0, "Priority 0'dan az olamaz."],
    },

    progress: {
      type: Number,
      required: [true, "Progress değeri zorunludur."],
    },
    status: {
      type: String,
      enum: ["Beklemede", "Devam Ediyor", "Çözüldü"],
      required: [true, "Status değeri zorunludur."],
    },
  },
  {
    timestamps: true,
    // client'a gonderilen __v degerini kaldir.
    versionKey: false,
    // client,a gonderilirkenki _id degeri kaldirilir.
    toJSON: {
      virtuals: true,
      transform: function (doc, ret: any) {
        delete ret._id;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
    },
  },
);

// ticket verilerini yonetmek icin  model olustur,
// eger daha once Ticket modeli olusturulduysa onu al yoksa yenisini olustur.
const Ticket =
  mongoose.models.Ticket || mongoose.model<ITicket>("Ticket", ticketSchema);
export default Ticket;
