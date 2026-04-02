module.exports = function (sequelize, DataTypes) {
  const AdsImages = sequelize.define("ads_images", {
    adId: { type: DataTypes.STRING },
  });
  const AdsTimings = sequelize.define("ads_timings", {
    adId: { type: DataTypes.STRING },
  });
  const AdsPosts = sequelize.define("ads_posts", {
    adId: { type: DataTypes.STRING },
  });
  const Transactions = sequelize.define("transactions", {
    adId: { type: DataTypes.STRING },
  });
  const Ads = sequelize.define(
    "ads",
    {
      adsNo: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
      },
      type: {
        type: DataTypes.ENUM,
        values: ["paid", "free"],
        defaultValue: "free",
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      extra_title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      slug: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      category: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      address: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      postal_code: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      city: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      state: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      area: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      services: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      age: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      contact_no: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      email_address: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      is_whatsapp: {
        type: DataTypes.TINYINT(2),
        defaultValue: 0,
        get: function () {
          const rawValue = this.getDataValue("is_whatsapp");
          return rawValue == "1" ? true : false;
        },
      },
      is_call: {
        type: DataTypes.TINYINT(2),
        defaultValue: 0,
        get: function () {
          const rawValue = this.getDataValue("is_call");
          return rawValue == "1" ? true : false;
        },
      },
      status: {
        type: DataTypes.ENUM,
        values: [
          "pending",
          "publish",
          "rejected",
          "deleted",
          "active",
          "inactive",
          "expired",
        ],
        defaultValue: "pending",
      },
      is_admin: {
        type: DataTypes.TINYINT(2),
        defaultValue: 0,
      },
      is_top_rated: {
        type: DataTypes.TINYINT(2),
        defaultValue: 0,
      },
    },
    { tableName: "ads" }
  );
  Ads.hasMany(AdsImages);
  Ads.hasMany(AdsTimings);
  Ads.hasMany(AdsPosts);
  Ads.hasMany(Transactions);

  Ads.selectFields = function () {
    return [
      "id",
      "adsNo",
      "userId",
      "title",
      "description",
      "category",
      "address",
      "pincode",
      "city",
      "area",
      "contact_no",
      "age",
      "email_address",
      "is_whatsapp",
      "is_call",
      "status",
    ];
  };
  return Ads;
};
