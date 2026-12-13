import mongoose, {
  Schema,
  model,
  type Model,
  type HydratedDocument,
} from "mongoose";
import bcryptjs from "bcryptjs";

interface Santa {
  name: string;
  password: string;
  passwordConfirm: string;
  wishlist: string[];
  beneficiaries: string[];
}

interface SantaMethods extends Model<Santa> {
  correctPassword(
    candidatePassword: string,
    userPassword: string,
  ): Promise<boolean>;
}

type SantaModel = Model<Santa, {}, SantaMethods>;

//const santaSchema = new Schema<Santa, Model<Santa>, SantaMethods>({
const santaSchema = new Schema<Santa, SantaModel, SantaMethods>({
  // schema fields
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: [3, "Your name must be at least three characters in length!"],
  },

  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [8, "Too short! The password must be at least 8 characters."],
    select: false,
  },

  passwordConfirm: {
    type: String,
    required: [true, "Please confirm your password."],
    validate: {
      validator: function (value: string): boolean {
        const password =
          this instanceof mongoose.Query ? this.get("password") : this.password;
        return value === password;
      },
      message: "Not the same as your password. The passwords must match!",
    },
  },

  wishlist: [String],

  beneficiaries: [{ type: mongoose.Schema.ObjectId, ref: "secretSanta" }],
});

//const santaSchema: Schema = new Schema({});

santaSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const p: string = "" + this.password;
  this.password = await bcryptjs.hash(p, 12);
  this.passwordConfirm = "";
});

santaSchema.method(
  "correctPassword",
  async function (
    candidatePassword: string,
    userPassword: string,
  ): Promise<boolean> {
    return await bcryptjs.compare(candidatePassword, userPassword);
  },
);

//const SecretSanta = model("secretSanta", santaSchema);
const SecretSanta = model<Santa, SantaModel>("secretSanta", santaSchema);

export { SecretSanta };
