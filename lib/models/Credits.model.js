module.exports = function (sequelize, DataTypes) {
  const Credits = sequelize.define(
    "credits",
    {
      total_credits: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      current_credits: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      free_credits: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
      },
      discount_price:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
      },
      discount_percent:{
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      status: {
        type: DataTypes.TINYINT(1),
        defaultValue: 0,
      },
     
    },
    { tableName: "credits" }
  );
  Credits.selectFields = function () {
    return [
      "id",
      "total_credits",
      "current_credits",
      "free_credits",
      "price",
      "discount_price",
      "discount_percent",
      "status"
    ];
  };
  return Credits;
};
