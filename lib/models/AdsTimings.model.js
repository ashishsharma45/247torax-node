module.exports = function (sequelize, DataTypes) {
  const AdsTimings = sequelize.define(
    "ads_timings",
    {
        adId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      timingId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    { tableName: "ads_timings" }
  );
  AdsTimings.selectFields = function () {
    return [
      "id",
      "adId",
      "timingId",
    ];
  };
  return AdsTimings;
};
