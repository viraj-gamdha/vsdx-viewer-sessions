import { Schema, Document, model, UpdateQuery } from "mongoose";
import { IUser } from "@/types/user";
import bcrypt from "bcrypt";

export interface IUserDoc extends IUser, Document {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUserDoc>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxLength: 20,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minLength: 8,
    },
  },
  {
    timestamps: true,
  }
);

//
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

userSchema.pre("findOneAndUpdate", async function (next) {
  const update = this.getUpdate();

  if (update && typeof update === "object" && "password" in update) {
    const updateQuery = update as UpdateQuery<{ password: string }>;

    if (updateQuery.password) {
      const salt = await bcrypt.genSalt(10);
      updateQuery.password = await bcrypt.hash(updateQuery.password, salt);
      this.setUpdate(updateQuery);
    }
  }

  next();
});

userSchema.methods.comparePassword = async function (
  candidatePassword: string
) {
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = model<IUserDoc>("User", userSchema);
