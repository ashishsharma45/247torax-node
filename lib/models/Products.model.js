module.exports = function (sequelize, DataTypes) {
  const Products = sequelize.define(
    "products",
    {
      title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      sub_title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      long_description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      short_description: {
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
      status: {
        type: DataTypes.TINYINT(1),
        defaultValue: 0,
      },
     
    },
    { tableName: "products" }
  );
  Products.selectFields = function () {
    return [
      "id",
      "title",
      "sub_title",
      "long_description",
      "short_description",
      "image",
      "status"
    ];
  };
  return Products;
};
