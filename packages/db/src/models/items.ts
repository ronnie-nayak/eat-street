import { Schema, model, models } from "mongoose";


type ItemsType = {
  name: string;
  desc: string;
  price: number;
  oldPrice: number;
  stock: number;
  sold: number;
  dateAdded: Date;
  totalStars: number;
  type: string;
  image: string;
  // newTag: boolean;
  favouriteUsers: { refId: Schema.Types.ObjectId }[];
  cartUsers: { refId: Schema.Types.ObjectId }[];
  comments: { refId: Schema.Types.ObjectId }[];
};

type ItemsSchemaType = Schema<ItemsType>;

const ItemsSchema: ItemsSchemaType = new Schema({
  name: {
    type: String,
    required: [true, "namer is required duh"],
  },
  desc: {
    type: String,
    required: [true, "Itemsname is required dub"],
  },
  price: {
    type: Number,
  },
  oldPrice: {
    type: Number,
  },
  stock: {
    type: Number,
  },
  sold: {
    type: Number,
  },
  dateAdded: {
    type: Date,
  },
  totalStars: {
    type: Number,
  },

  type: {
    type: String,
  },
  image: {
    type: String,
  },
  // newTag: {
  //   type: Schema.Types.Boolean,
  //   required: [true, 'newTag is required duh']
  // },
  favouriteUsers: [
    new Schema(
      {
        refId: { type: Schema.Types.ObjectId, ref: "Users" },
      },
      { _id: false },
    ),
  ],
  cartUsers: [
    new Schema(
      {
        refId: { type: Schema.Types.ObjectId, ref: "Users" },
      },
      { _id: false },
    ),
  ],
  comments: [
    new Schema(
      {
        refId: { type: Schema.Types.ObjectId, ref: "Comments" },
      },
      { _id: false },
    ),
  ],
});

// @ts-ignore
export const Items = models?.Items || model("Items", ItemsSchema);
