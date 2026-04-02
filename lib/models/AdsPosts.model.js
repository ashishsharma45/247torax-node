module.exports = function (sequelize, DataTypes) {
  const AdsPosts = sequelize.define(
    "ads_posts",
    {
      adId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      startDateTIme: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      endDateTIme: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      paidStatus: {
        type: DataTypes.TINYINT(2),
        defaultValue: 0,
      },
    },
    { tableName: "ads_posts" }
  );
  AdsPosts.selectFields = function () {
    return ["id"];
  };
  return AdsPosts;
};
