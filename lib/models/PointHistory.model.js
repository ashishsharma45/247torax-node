module.exports = function (sequelize, DataTypes) {
  const PointHistory = sequelize.define(
    "point_history",
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      points:{
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      type:{
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      type:{
        type: DataTypes.ENUM,
        values: ['cr', 'dr'],
        allowNull: false, 
      }
    },
    { tableName: "point_history" }
  );
  PointHistory.selectFields = function () {
    return [
      "id",
      "adId",
      "image_url",
    ];
  };
  return PointHistory;
};
