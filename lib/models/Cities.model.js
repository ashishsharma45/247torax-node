module.exports = function (sequelize, DataTypes) {
  const Cities = sequelize.define(
    "cities",
    {
      name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      slug: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      descriptions: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      h1Tag: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      second_description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      small_description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      escort_description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      male_escort_description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      massage_description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      titleTag: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      descriptionTag: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      keywordTag: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    { tableName: "cities" }
  );
  Cities.selectFields = function () {
    return ["id", "adId", "image_url"];
  };
  return Cities;
};
