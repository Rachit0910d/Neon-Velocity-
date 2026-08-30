import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const organizerSchema = new mongoose.Schema(
  {

    organizerName: {
      type: String,
      required: true,
      trim: true,
    },

    organizationName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please fill a valid email address",
      ],
    },

    password: {
      type: String,
      minlength: [6, "Please enter password at least 6 characters long"],
      required: function () {
        return this.authProvider === "local";
      },
    },

    mobileNo: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      trim: true,
    },

    termsAccepted: {
      type: Boolean,
      required: true,
      default: false,
    },

    profileImage:{
      type: String,
      default: ""
    },

    avatar: {
      type: String,
      default: "",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    lastLogin: {
      type: Date,
    },

    authProvider: {
      type: String,
      enum: ["google", "local"],
      default: "local",
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive", "suspended", "banned"],
      default: "active",
    },


    settings: {
      profile: {
        tagline: {
          type: String,
          trim: true,
          default: "",
        },

        supportEmail: {
          type: String,
          lowercase: true,
          trim: true,
          default: "",
        },

        website: {
          type: String,
          trim: true,
          default: "",
        },

        timezone: {
          type: String,
          default: "UTC+05:30",
        },

        currency: {
          type: String,
          default: "INR",
        },

        bio: {
          type: String,
          trim: true,
          default: "",
        },

        logoUrl: {
          type: String,
          default: "",
        },

        bannerUrl: {
          type: String,
          default: "",
        },

        games: {
          type: [String],
          default: [],
        },
      },

      rules: {
        defaultFormat: {
          type: String,
          enum: [
            "Single Elimination",
            "Double Elimination",
            "Swiss System",
            "Round Robin",
          ],
          default: "Single Elimination",
        },

        checkInWindow: {
          type: Number,
          default: 30,
          min: 0,
        },

        autoDisqualifyMinutes: {
          type: Number,
          default: 15,
          min: 0,
        },

        maxRosterSize: {
          type: Number,
          default: 5,
          min: 1,
        },

        allowSubstitutes: {
          type: Boolean,
          default: true,
        },

        requireScreenshotProof: {
          type: Boolean,
          default: true,
        },

        mandatoryAntiCheat: {
          type: Boolean,
          default: true,
        },

        spectatorDelayMinutes: {
          type: Number,
          default: 3,
          min: 0,
        },

        disputeGracePeriodHours: {
          type: Number,
          default: 24,
          min: 0,
        },

        autoDisqualifyNoShow: {
          type: Boolean,
          default: true,
        },
      },

      payouts: {
        payoutProvider: {
          type: String,
          enum: [
            "Stripe Connect",
            "PayPal Payouts",
            "Crypto USDT",
          ],
          default: "Stripe Connect",
        },

        organizerFeePercent: {
          type: Number,
          default: 5,
          min: 0,
          max: 100,
        },

        autoDisburseWinners: {
          type: Boolean,
          default: true,
        },

        minPayoutThreshold: {
          type: Number,
          default: 50,
          min: 0,
        },

        taxId: {
          type: String,
          default: "",
          select: false,
        },

        connectedAccount: {
          type: String,
          default: "",
        },

        payoutMethodStatus: {
          type: String,
          enum: [
            "Not Connected",
            "Pending",
            "Active & Verified",
            "Suspended",
          ],
          default: "Not Connected",
        },
      },

      security: {
        twoFactorEnabled: {
          type: Boolean,
          default: false,
        },

        discordWebhookUrl: {
          type: String,
          default: "",
          select: false,
        },

        twitchChannel: {
          type: String,
          default: "",
        },

        autoEmbedStream: {
          type: Boolean,
          default: false,
        },

        sessionTimeoutMinutes: {
          type: Number,
          default: 60,
          min: 5,
        },
      },


      notifications: {
        emailOnRegistration: {
          type: Boolean,
          default: true,
        },

        discordMatchDisputeAlert: {
          type: Boolean,
          default: true,
        },

        smsPayoutAlert: {
          type: Boolean,
          default: false,
        },

        dailyFinancialDigest: {
          type: Boolean,
          default: true,
        },

        weeklyAnalyticsReport: {
          type: Boolean,
          default: true,
        },

        soundAlerts: {
          type: Boolean,
          default: true,
        },
      },
    },


    refreshToken: {
      type: String,
      default: "",
    },


    resetPasswordToken: {
      type: String,
    },

    resetPasswordExpiry: {
      type: Date,
    },

    emailVerificationToken: {
      type: String,
    },

    emailVerificationExpiry: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

organizerSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    { _id: this._id, email: this.email, role: "organizer" },
    process.env.ORGANIZER_ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ORGANIZER_ACCESS_TOKEN_EXPIRY },
  );
};

organizerSchema.methods.generateRefreshToken = function () {
  return jwt.sign({ _id: this._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
  });
};

organizerSchema.methods.comparePassword = async function (pass) {
  return await bcrypt.compare(pass, this.password);
};

organizerSchema.methods.generateResetPasswordToken = function () {
  const token = crypto.randomBytes(20).toString("hex");

  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  this.resetPasswordExpiry = Date.now() + 15 * 60 * 1000;

  return token;
};

organizerSchema.statics.hashPassword = async function (pass) {
  return await bcrypt.hash(pass, 10);
};

const Organizer = mongoose.model("organizer", organizerSchema);

export default Organizer;
