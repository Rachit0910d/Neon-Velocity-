import { body } from "express-validator";

const organizerSettingsValidator = () => {
  return [
    body("profile.targline")
      .optional()
      .trim()
      .isLength({ max: 150 })
      .withMessage("Tagline cannot exceed 150 characters"),

    body("profile.supportEmail")
      .optional()
      .trim()
      .isEmail()
      .withMessage("Please provide a valid support email"),

    body("profile.website")
      .optional()
      .trim()
      .isURL()
      .withMessage("Please provide a valid website URL"),

    body("profile.timezone")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Timezone cannot be empty"),

    body("profile.currency")
      .optional()
      .trim()
      .isLength({ min: 3, max: 3 })
      .withMessage("Currency must be a 3-character code"),

    body("profile.bio")
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Bio cannot exceed 1000 characters"),

    body("profile.logoUrl")
      .optional()
      .trim()
      .isURL()
      .withMessage("Please provide a valid logo URL"),

    body("profile.bannerUrl")
      .optional()
      .trim()
      .isURL()
      .withMessage("Please provide a valid banner URL"),

    body("profile.games")
      .optional()
      .isArray()
      .withMessage("Games must be an array"),

    body("profile.games.*")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Game name cannot be empty"),

    body("rules.defaultFormat")
      .optional()
      .isIn([
        "Single Elimination",
        "Double Elimination",
        "Swiss System",
        "Round Robin",
      ])
      .withMessage("Invalid tournament format"),

    body("rules.checkInWindow")
      .optional()
      .isInt({ min: 0 })
      .withMessage("Check-in window must be 0 or greater"),

    body("rules.autoDisqualifyMinutes")
      .optional()
      .isInt({ min: 0 })
      .withMessage("Auto-disqualify minutes must be 0 or greater"),

    body("rules.maxRosterSize")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Maximum roster size must be at least 1"),

    body("rules.allowSubstitutes")
      .optional()
      .isBoolean()
      .withMessage("allowSubstitutes must be a boolean"),

    body("rules.mandatoryAntiCheat")
      .optional()
      .isBoolean()
      .withMessage("mandatoryAntiCheat must be a boolean"),

    body("rules.spectatorDelayMinutes")
      .optional()
      .isInt({ min: 0 })
      .withMessage("Spectator delay must be 0 or greater"),

    body("rules.disputeGracePeriodHours")
      .optional()
      .isInt({ min: 0 })
      .withMessage("Dispute grace period must be 0 or greater"),

    body("rules.autoDisqualifyNoShow")
      .optional()
      .isBoolean()
      .withMessage("autoDisqualifyNoShow must be a boolean"),

    body("payouts.payoutProvider")
      .optional()
      .isIn(["Stripe Connect", "PayPal Payouts", "Crypto USDT"])
      .withMessage("Invalid payout provider"),

    body("payouts.organizerFeePercent")
      .optional()
      .isFloat({ min: 0, max: 100 })
      .withMessage("Organizer fee must be between 0 and 100"),

    body("payouts.autoDisburseWinners")
      .optional()
      .isBoolean()
      .withMessage("autoDisburseWinners must be a boolean"),

    body("payouts.minPayoutThreshold")
      .optional()
      .isFloat({ min: 0 })
      .withMessage("Minimum payout threshold cannot be negative"),

    body("payouts.payoutMethodStatus")
      .optional()
      .isIn(["Not Connected", "Pending", "Active & Verified", "Suspended"])
      .withMessage("Invalid payout method status"),

    body("security.twoFactorEnabled")
      .optional()
      .isBoolean()
      .withMessage("twoFactorEnabled must be a boolean"),

    body("security.discordWebhookUrl")
      .optional()
      .trim()
      .isURL()
      .withMessage("Please provide a valid Discord webhook URL"),

    body("security.twitchChannel")
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage("Twitch channel name is too long"),

    body("security.autoEmbedStream")
      .optional()
      .isBoolean()
      .withMessage("autoEmbedStream must be a boolean"),

    body("security.sessionTimeoutMinutes")
      .optional()
      .isInt({ min: 5 })
      .withMessage("Session timeout must be at least 5 minutes"),

    body("notifications.emailOnRegistration")
      .optional()
      .isBoolean()
      .withMessage("emailOnRegistration must be a boolean"),

    body("notifications.discordMatchDisputeAlert")
      .optional()
      .isBoolean()
      .withMessage("discordMatchDisputeAlert must be a boolean"),

    body("notifications.smsPayoutAlert")
      .optional()
      .isBoolean()
      .withMessage("smsPayoutAlert must be a boolean"),

    body("notifications.dailyFinancialDigest")
      .optional()
      .isBoolean()
      .withMessage("dailyFinancialDigest must be a boolean"),

    body("notifications.weeklyAnalyticsReport")
      .optional()
      .isBoolean()
      .withMessage("weeklyAnalyticsReport must be a boolean"),

    body("notifications.weeklyAnalyticsReport")
      .optional()
      .isBoolean()
      .withMessage("weeklyAnalyticsReport must be a boolean"),

    body("notifications.soundAlerts")
      .optional()
      .isBoolean()
      .withMessage("soundAlerts must be a boolean"),
  ];
};

export default organizerSettingsValidator;