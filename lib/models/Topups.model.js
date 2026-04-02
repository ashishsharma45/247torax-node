module.exports = function (sequelize, DataTypes) {
  const Topups = sequelize.define(
    "topups",
    {
      title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      image: {
        type: DataTypes.TEXT,
        defaultValue: "",
        allowNull: false,
        get: function () {
          const rawValue = this.getDataValue("image");
          const imageUrl = rawValue
            ? process.env.UPLOAD_URL + rawValue
            : process.env.BASE_URL + "img/no-images/img.png";
          return imageUrl;
        },
      },
      days:{
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      tops:{
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
      },
      discount_percent:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
      },
      discount_price:{
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      is_full:{
        type: DataTypes.TINYINT(1),
        defaultValue: 0,
      },
      status: {
        type: DataTypes.TINYINT(1),
        defaultValue: 0,
      },
     
    },
    { tableName: "topups" }
  );
  Topups.selectFields = function () {
    return [
      "id",
      "title",
      "days",
      "tops",
      "image",
      "price",
      "status"
    ];
  };
  return Topups;
};
