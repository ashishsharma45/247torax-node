module.exports = function (sequelize, DataTypes) {
  const ContactUs = sequelize.define(
    "contact_us",
    {
      name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      email: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      subject: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    { tableName: "contact_us" }
  );
  ContactUs.selectFields = function () {
    return ["id", "adId", "timingId"];
  };
  return ContactUs;
};
