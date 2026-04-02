module.exports = function (sequelize, DataTypes) {
  const Timings = sequelize.define(
    "timings",
    {
      startTime: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      endTime: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    { tableName: "timings" }
  );
  Timings.selectFields = function () {
    return [
      "id",
      "startTime",
      "endTime",
    ];
  };
  return Timings;
};
