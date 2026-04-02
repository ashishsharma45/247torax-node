module.exports = function (sequelize, DataTypes) {
  const AdsImages = sequelize.define(
    "ads_images",
    {
      adId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      image_url:{
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    { tableName: "ads_images" }
  );
  AdsImages.selectFields = function () {
    return [
      "id",
      "adId",
      "image_url",
    ];
  };
  return AdsImages;
};
