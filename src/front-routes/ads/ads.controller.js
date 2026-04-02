var _ = require("lodash");
const Razorpay = require("razorpay");
const crypto = require("crypto");
var fs = require("fs");
let watermark = require("jimp-watermark");
//Model
const db = require("../../../lib/models");
const Ads = require("../../../lib/models").ads;
const AdsImages = require("../../../lib/models").ads_images;
const AdsTimings = require("../../../lib/models").ads_timings;
const Timings = require("../../../lib/models").timings;

const Transactions = require("../../../lib/models").transactions;
const PointHistory = require("../../../lib/models").point_history;
const Users = require("../../../lib/models").users;
const Credits = require("../../../lib/models").credits;
const StateWithCity = require("../../utils/StateWithCity");
const basePath = "./public/uploads/";
const Topups = require("../../../lib/models").topups;
const Op = db.Sequelize.Op;
const {
  getPagination,
  getPaginationData,
  sortByOrder,
  generateAdSeries,
  slugify,
} = require("../../utils/common");
// Model Schema Function
const TableSchema = require("../../services");

class AdsController {
  checkUnique = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      let getData = await TableSchema.get(
        { where: { title: params.title } },
        Ads
      );
      if (getData) {
        return res.success(false, req.__("", "ADS_ALREADY_ADDED"));
      } else {
        return res.success(true, req.__("", "ADS_NOT_FOUND"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  get = async (req, res) => {
    try {
      let whereCondition = { status: "1" };

      let getListData = await TableSchema.getAll(
        {
          where: whereCondition,
        },
        Credits
      );

      return res.success(
        {
          credits: getListData,
        },
        req.__("GET_LIST_FOUND")
      );
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  razorpayOrders = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      if (
        params.amount &&
        (params.topupsId || params.creditId) &&
        (params.type == "credits" || params.type == "topups")
      ) {
        let getData = null;
        const instance = new Razorpay({
          key_id: process.env.RAZORPAY_KEY_ID, // YOUR RAZORPAY KEY
          key_secret: process.env.RAZORPAY_KEY_SECRET, // YOUR RAZORPAY SECRET
        });

        const payment_capture = 1;

        if (params.type == "topups") {
          getData = await TableSchema.get(
            { where: { id: params.topupsId, status: "1" } },
            Topups
          );
          if (!getData) {
            return res.warn({}, req.__("", "TOPUPS_NOT_FOUND"));
          }
        }

        const options = {
          currency: "INR",
          payment_capture,
        };

        if (getData && params.type == "topups") {
          options["receipt"] =
            "247TORAX_TOPUPS_" + Math.floor(Math.random() * 99999) + 1;
          options["amount"] = parseInt(getData?.discount_price) + "00";
        }

        const order = await instance.orders.create(options);
        return res.success(order, req.__("ORDER_SUCCESS"));
      } else {
        return res.warn({}, req.__("", "TOPUPS_NOT_FOUND"));
      }
    } catch (error) {
      console.log(error);
      return res.serverError({}, req.__("SERVER_ERROR"), error);
    }
  };

  getList = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const page = params?.page ? params?.page : 1;
      var sort = [["createdAt", "DESC"]];
      const size = params?.limit ? params?.limit : 5;
      const { limit, offset } = await getPagination(page, size);
      if (params?.sortBy != "") {
        const { sortField, sortOrder } = sortByOrder(params.sortBy);

        sort = [[sortField, sortOrder]];
      }

      let searchBy = "";
      var filter = [{ userId: req.user.id }];
      if (params?.keyword) {
        let searchKeyword = params.keyword;
        searchKeyword =
          searchKeyword.indexOf("+") === 0
            ? searchKeyword.replace("+", "")
            : searchKeyword;
        searchBy = {
          [Op.or]: [
            { title: { [Op.like]: "%" + searchKeyword + "%" } },
            { description: { [Op.like]: "%" + searchKeyword + "%" } },
            { category: { [Op.like]: "%" + searchKeyword + "%" } },
            { city: { [Op.like]: "%" + searchKeyword + "%" } },
            { contact_no: { [Op.like]: "%" + searchKeyword + "%" } },
            { email_address: { [Op.like]: "%" + searchKeyword + "%" } },
          ],
        };
        filter.push(searchBy);
      }
      let result = await TableSchema.findAndCountAll(
        {
          where: filter,
          include: [
            {
              model: Transactions,
              as: "transactions",
              where: { payment_status: "paid" },
              order: [["createdAt", "DESC"]],
              limit: 1,
              required: false,
            },
          ],
          order: sort,
          limit: limit,
          offset: offset,
        },
        Ads
      );
      const resultData = await getPaginationData(result, page, limit);
      return res.success(resultData, req.__("", "LIST_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  add = async (req, res) => {
    try {
      let images = [];
      if (req.files) {
        if (req.files.images) {
          images = req.files.images;
        }
      }
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const {
        title,
        description,
        category,
        address,
        postal_code,
        city,
        area,
        contact_no,
        contact_age,
        contact_email,
        topupsId,
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature,
        receipt,
        timing,
        type,
        is_call,
        is_whatsapp,
      } = params;
      const stateData = StateWithCity["all-regions"].filter(
        (item) =>
          item.code.trim().toLowerCase() ==
          city.replace(" ", "-").trim().toLowerCase()
      );
      let state = null;
      if (stateData.length) {
        state = stateData[0].region;
      }
      const createPayload = {
        adsNo: await generateAdSeries(),
        userId: req.user.id,
        title: title,
        type: type,
        slug: slugify(title),
        description: description,
        category: category,
        address: address,
        postal_code: postal_code,
        city: city.replace(" ", "-").trim().toLowerCase(),
        state: state.trim().toLowerCase(),
        area: area,
        contact_no: contact_no,
        age: contact_age,
        email_address: contact_email,
        is_whatsapp: is_whatsapp == true ? "1" : "0",
        is_call: is_call == true ? "1" : "0",
        status: "pending",
      };
      let create = await TableSchema.create(createPayload, Ads);
      if (create) {
        if (images.length) {
          for (let index = 0; index < images.length; index++) {
            const element = images[index];
            const imagePath = basePath + element.filename;
            const waterMarkImageName =
              id +
              "-watermark-" +
              element.filename.substr(0, element.filename.lastIndexOf(".")) +
              ".webp";
            sharp(imagePath)
              .toFormat("webp")
              .webp({ quality: 80 })
              .toFile(basePath + waterMarkImageName, (err, info) => {
                if (err) {
                  console.error(err);
                } else {
                  console.log("Image converted successfully:", info);
                }
              });
            let options = {
              ratio: 0.6, // Should be less than one
              opacity: 0.6, //Should be less than one
              dstPath: basePath + waterMarkImageName,
            };
            const waterImgData = await watermark.addWatermark(
              imagePath,
              process.env.BASE_URL + "img/" + "logo.png",
              options
            );
            if (waterImgData) {
              const imageCreate = await TableSchema.create(
                {
                  adId: create.id,
                  image_url: waterMarkImageName,
                },
                AdsImages
              );
              if (imageCreate) {
                let filePath = basePath + element.filename;
                fs.exists(filePath, function (exists) {
                  if (exists) {
                    console.log("File exists. Deleting now ...");
                    fs.unlinkSync(filePath);
                  } else {
                    console.log("File not found, so not deleting.");
                  }
                });
              }
            }
          }
        }
        if (type == "paid") {
          let getTopUpsData = await TableSchema.get(
            { where: { id: topupsId, status: "1" } },
            Topups
          );
          if (
            topupsId &&
            razorpay_payment_id &&
            razorpay_order_id &&
            razorpay_signature
          ) {
            await TableSchema.create(
              {
                adId: create.id,
                userId: req.user.id,
                topupId: topupsId,
                type: "0",
                amount: getTopUpsData.discount_price,
                razorpay_payment_id: razorpay_payment_id,
                razorpay_order_id: razorpay_order_id,
                razorpay_signature: razorpay_signature,
                receiptId: receipt,
                payment_status: "unpaid",
              },
              Transactions
            );
          }

          const timeArray = timing.split(",");
          if (timeArray.length) {
            for (let index = 0; index < timeArray.length; index++) {
              const element = timeArray[index];
              let getTimingsData = await TableSchema.get(
                { where: { id: element } },
                Timings
              );
              if (getTimingsData) {
                await TableSchema.create(
                  {
                    adId: create.id,
                    timingId: element,
                  },
                  AdsTimings
                );
              }
            }
          } else {
            let timingsData = await TableSchema.getAll({}, Timings);
            for (let index = 0; index < timingsData.length; index++) {
              await TableSchema.create(
                {
                  adId: create.id,
                  timingId: timingsData.id,
                },
                AdsTimings
              );
            }
          }
        }

        return res.success(create, req.__("", "CREATE_ADS"));
      } else {
        return res.warn({}, req.__("", "CREATE_ADS_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  getDetails = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { id, slug } = params;

      let filter = { id: id };

      let getData = await TableSchema.get(
        { where: filter, include: { model: AdsImages } },
        Ads
      );
      if (!getData) {
        return res.warn({}, req.__("", "ADS_NOT_FOUND"));
      }

      return res.success(getData, req.__("", "ADS_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  update = async (req, res) => {
    try {
      let images = [];
      if (req.files) {
        if (req.files.images) {
          images = req.files.images;
        }
      }
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const {
        id,
        title,
        description,
        category,
        address,
        postal_code,
        city,
        area,
        contact_no,
        contact_age,
        contact_email,
        is_whatsapp,
        is_call,
        status,
      } = params;

      let getData = await TableSchema.get({ where: { id: id } }, Ads);
      if (!getData) {
        return res.warn({}, req.__("", "ADS_NOT_FOUND"));
      }
      const stateData = StateWithCity["all-regions"].filter(
        (item) =>
          item.code.trim().toLowerCase() ==
          city.replace(" ", "-").trim().toLowerCase()
      );
      let state = null;
      if (stateData.length) {
        state = stateData[0].region;
      }
      const updatePayload = {
        title: title,
        slug: slugify(title),
        description: description,
        category: category,
        address: address,
        postal_code: postal_code,
        city: city.replace(" ", "-").trim().toLowerCase(),
        state: state.trim().toLowerCase(),
        area: area,
        contact_no: contact_no,
        age: contact_age,
        email_address: contact_email,
        is_whatsapp: is_whatsapp === "on" ? "1" : "0",
        is_call: is_call === "on" ? "1" : "0",
        status: status,
      };
      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: id },
        },
        Ads
      );
      if (update) {
        if (images.length) {
          for (let index = 0; index < images.length; index++) {
            const element = images[index];
            await TableSchema.create(
              {
                adId: id,
                image_url: element.filename,
              },
              AdsImages
            );
          }
        }
        return res.success({}, req.__("", "UPDATE_ADS"));
      } else {
        return res.warn({}, req.__("", "UPDATE_ADS_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new AdsController();
