import mongoose from "mongoose";

const tournamentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    game: {
      type: String,
      required: true,
      enum: [
        "BGMI",
        "PUBG",
        "Free Fire",
        "Valorant",
        "CS2",
        "COD Mobile",
        "Call of Duty",
        "Apex Legends",
        "Fortnite",
      ],
    },

    banner: {
      type: String,
      required: true,
    },

    thumbnail: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    organizerName: {
      type: String,
      required: true,
    },

    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organizer",
      required: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    mode: {
      type: String,
      enum: ["Solo", "Duo", "Squad", "5v5"],
      required: true,
    },

    format: {
      type: String,
      enum: [
        "Single Elimination",
        "Double Elimination",
        "Round Robin",
        "Swiss",
        "League",
      ],
      required: true,
    },

    map: {
      type: String,
      default: "",
    },

    region: {
      type: String,
      default: "Global",
    },

    platform: {
      type: String,
      enum: ["PC", "Mobile", "Console"],
      required: true,
    },

    entryFee: {
      type: Number,
      default: 0,
      min: 0,
    },

    prizePool: {
      type: Number,
      default: 0,
      min: 0,
    },

    currency: {
      type: String,
      default: "USD",
    },

    maxParticipants: {
      type: Number,
      required: true,
    },

    currentParticipants: {
      type: Number,
      default: 0,
    },

    waitingParticipants: {
      type: Number,
      default: 0,
    },

    registrationOpen: {
      type: Date,
      required: true,
    },

    registrationDeadline: {
      type: Date,
      required: true,
    },

    checkInTime: {
      type: Date,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    roomId: {
      type: String,
      default: "",
    },

    roomPassword: {
      type: String,
      default: "",
    },

    roomPublished: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: [
        "Draft",
        "Upcoming",
        "Registration Open",
        "Registration Closed",
        "Live",
        "Completed",
        "Cancelled",
      ],
      default: "Draft",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isPublic: {
      type: Boolean,
      default: true,
    },

    rules: [
      {
        type: String,
      },
    ],

    streamLink: {
      type: String,
      default: "",
    },

    discordLink: {
      type: String,
      default: "",
    },

    whatsappLink: {
      type: String,
      default: "",
    },

    winner: {
      type: String,
      default: "",
    },

    runnerUp: {
      type: String,
      default: "",
    },

    thirdPlace: {
      type: String,
      default: "",
    },

    views: {
      type: Number,
      default: 0,
    },

    likes: {
      type: Number,
      default: 0,
    },

    reports: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

export const Tournament = mongoose.model("Tournament", tournamentSchema);
