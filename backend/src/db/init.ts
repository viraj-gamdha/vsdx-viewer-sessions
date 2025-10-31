import mongoose from "mongoose";

export const connectDB = (uri: string) =>
  mongoose
    .connect(uri, { dbName: "vsdx-viewer" })
    .then((c) => console.log(`Connected to DB to ${c.connection.host}`))
    .catch((e) => console.log(e));