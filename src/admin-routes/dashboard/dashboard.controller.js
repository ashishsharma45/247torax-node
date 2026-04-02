var _ = require("lodash");
var fs = require("fs");
let moment = require("moment");
let watermark = require("jimp-watermark");
//Model
const db = require("../../../lib/models");
const Ads = require("../../../lib/models").ads;
// Model Schema Function
const TableSchema = require("../../services");
const Op = db.Sequelize.Op;

class AdsController {
  getCounter = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      let pendingCounter = await TableSchema.count(
        { where: { status: "pending" } },
        Ads
      );
      let expiredCounter = await TableSchema.count(
        { where: { status: "expired" } },
        Ads
      );
      let freeCounter = await TableSchema.count(
        { where: { type: "free" } },
        Ads
      );

      let sevenDayExpiredCounter = await TableSchema.count(
        { where: { type: "free" } },
        Ads
      );

      let data = {
        pending: pendingCounter,
        expired: expiredCounter,
        freeAds: freeCounter,
        lastWeekExpiredAds: sevenDayExpiredCounter,
      };

      return res.success(data, req.__("", "COUNTER_FOUND"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new AdsController();
