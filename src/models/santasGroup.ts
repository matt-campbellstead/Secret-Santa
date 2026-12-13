import mongoose, { Schema, model, type Model } from "mongoose";

interface ISantaGroup {
  groupName: string;
  groupSize: number;
  spendingLimit: number;
  isFull: boolean;
  santas: any[];
}

type SantaGroupModel = Model<ISantaGroup, {}>;

const groupSchema: Schema = new Schema<ISantaGroup, SantaGroupModel>({
  groupName: String,

  groupSize: Number,

  spendingLimit: Number,

  isFull: {
    type: Boolean,
    default: false,
  },

  santas: [{ type: mongoose.Schema.ObjectId, ref: "secretSanta" }],
});

const SantaGroup = model<ISantaGroup, SantaGroupModel>(
  "santaGroup",
  groupSchema,
);

export { SantaGroup };
