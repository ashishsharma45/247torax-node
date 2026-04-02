var _ = require("lodash");
var fs = require("fs");
let moment = require("moment");
let watermark = require("jimp-watermark");
let sharp = require("sharp");
//Model
const db = require("../../../lib/models");
const Ads = require("../../../lib/models").ads;
const AdsImages = require("../../../lib/models").ads_images;
const AdsPosts = require("../../../lib/models").ads_posts;
const AdsTimings = require("../../../lib/models").ads_timings;
const Timings = require("../../../lib/models").timings;
const Transactions = require("../../../lib/models").transactions;
const Topups = require("../../../lib/models").topups;
// Model Schema Function
const TableSchema = require("../../services");
const Op = db.Sequelize.Op;
const StateWithCity = require("../../utils/StateWithCity");
const area = require("../../utils/area.json");

const basePath = "./public/uploads/";
const {
  getPagination,
  getPaginationData,
  sortByOrder,
  generateAdSeries,
  slugify,
  adsExpired,
  staticAdsImage,
  staticAdsName,
  metaDataInsert,
  capitalize,
} = require("../../utils/common");
const {
  staticName,
  randomUniqueName,
  uniqueName,
  servicesAdded,
} = require("../../utils/staticName");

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
      var filter = [];
      if (params?.keyword) {
        let searchKeyword = params.keyword;
        searchKeyword =
          searchKeyword.indexOf("+") === 0
            ? searchKeyword.replace("+", "")
            : searchKeyword;
        searchBy = {
          [Op.or]: [
            { adsNo: { [Op.like]: "%" + searchKeyword + "%" } },
            { city: { [Op.like]: "%" + searchKeyword + "%" } },
            { state: { [Op.like]: "%" + searchKeyword + "%" } },
            { contact_no: { [Op.like]: "%" + searchKeyword + "%" } },
            { email_address: { [Op.like]: "%" + searchKeyword + "%" } },
          ],
        };
        filter.push(searchBy);
      }
      if (params?.filter) {
        if (params?.filter?.status === "expired") {
          adsExpired();
        }
        filter.push({ status: params?.filter?.status });
      }
      let count = await TableSchema.count(
        {
          where: filter,
        },
        Ads
      );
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
            { model: AdsImages },
          ],
          order: sort,
          limit: limit,
          offset: offset,
        },
        Ads
      );
      const resultData = await getPaginationData(result, page, limit);
      resultData["total"] = count;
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
        age,
        startDateTIme,
        endDateTIme,
        email_address,
        is_whatsapp,
        is_call,
      } = params;
      const stateData = StateWithCity["alls"].filter(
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
        slug: slugify(title),
        description: description,
        category: category,
        address: address,
        postal_code: postal_code,
        city: city.replace(" ", "-").trim().toLowerCase(),
        state: state.trim().toLowerCase(),
        area: area,
        contact_no: contact_no,
        age: age,
        email_address: email_address,
        is_whatsapp: is_whatsapp == true ? "1" : "0",
        is_call: is_call == true ? "1" : "0",
        status: "publish",
        is_admin: "1",
      };
      let create = await TableSchema.create(createPayload, Ads);
      if (create) {
        if (images.length) {
          for (let index = 0; index < images.length; index++) {
            const element = images[index];

            const imagePath = basePath + element.filename;

            const waterMarkImageName =
              create.id +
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
        let startTime = moment(startDateTIme, "YYYY-MM-DD HH:mm").format(
          "YYYY-MM-DD HH:mm"
        );
        let endTime = moment(endDateTIme, "YYYY-MM-DD HH:mm").format(
          "YYYY-MM-DD HH:mm"
        );
        await TableSchema.create(
          {
            adId: create.id,
            userId: create.userId,
            startDateTIme: startTime,
            endDateTIme: endTime,
            paidStatus: "1",
            is_admin: "1",
          },
          AdsPosts
        );
        return res.success(create, req.__("", "CREATE_ADS"));
      } else {
        return res.warn({}, req.__("", "CREATE_ADS_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  details = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { id } = params;
      let getData = await TableSchema.get(
        { where: { id: id }, include: { model: AdsImages } },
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
        age,
        email_address,
        is_whatsapp,
        is_call,
        status,
        startDateTIme,
        endDateTIme,
      } = params;

      let getData = await TableSchema.get({ where: { id: id } }, Ads);
      if (!getData) {
        return res.warn({}, req.__("", "ADS_NOT_FOUND"));
      }
      if (startDateTIme && endDateTIme) {
        let getAdsPostData = await TableSchema.get(
          { where: { adId: id, userId: req.user.id } },
          AdsPosts
        );
        if (!getAdsPostData) {
          return res.warn({}, req.__("", "ADS_NOT_FOUND"));
        }

        let update = await TableSchema.update(
          {
            startDateTIme: startDateTIme,
            endDateTIme: endDateTIme,
          },
          {
            where: { id: getAdsPostData.id },
          },
          AdsPosts
        );
        if (update) {
          await TableSchema.update(
            {
              status: "publish",
            },
            {
              where: { id: id },
            },
            Ads
          );
        }
        return res.success({}, req.__("", "UPDATE_ADS"));
      }
      let stateData = [];
      if (city) {
        stateData = StateWithCity["alls"].filter(
          (item) =>
            item.code.trim().toLowerCase() ==
            city.replace(" ", "-").trim().toLowerCase()
        );
      }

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
        age: age,
        email_address: email_address,
        is_whatsapp: is_whatsapp == "true" ? "1" : "0",
        is_call: is_call == "true" ? "1" : "0",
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
                  adId: id,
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
        return res.success({}, req.__("", "UPDATE_ADS"));
      } else {
        return res.warn({}, req.__("", "UPDATE_ADS_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  delete = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { id } = params;
      let getData = await TableSchema.get({ where: { id: id } }, Ads);
      if (!getData) {
        return res.warn({}, req.__("", "ADS_NOT_FOUND"));
      }
      await TableSchema.update(
        { status: "deleted" },
        {
          where: { id: id },
        },
        Ads
      );

      return res.success({}, req.__("", "DELETE_ADS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  deleteImages = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { id } = params;
      let getData = await TableSchema.get({ where: { id: id } }, AdsImages);
      if (!getData) {
        return res.warn({}, req.__("", "ADS_IMAGE_NOT_FOUND"));
      }

      await TableSchema.delete(
        {
          where: { id: id },
        },
        AdsImages
      );
      let filePath = basePath + getData.image_url;
      fs.exists(filePath, function (exists) {
        if (exists) {
          console.log("File exists. Deleting now ...");
          fs.unlinkSync(filePath);
        } else {
          console.log("File not found, so not deleting.");
        }
      });

      return res.success({}, req.__("", "DELETE_ADS_IMAGE"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  changeStatus = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { id, status } = params;
      let getData = await TableSchema.get({ where: { id: id } }, Ads);
      if (!getData) {
        return res.warn({}, req.__("", "ADS_NOT_FOUND"));
      }
      if (status === "publish") {
        let currentDate = moment().tz("Asia/Calcutta").format("yyyy-MM-DD");
        if (getData.type == "free") {
          let startTime = moment()
            .tz("Asia/Calcutta")
            .format("YYYY-MM-DD HH:mm");
          let endTime = moment()
            .add(48, "hours")
            .tz("Asia/Calcutta")
            .format("YYYY-MM-DD HH:mm");
          await TableSchema.create(
            {
              adId: getData.id,
              userId: getData.userId,
              startDateTIme: startTime,
              endDateTIme: endTime,
              paidStatus: "1",
              is_admin: "1",
            },
            AdsPosts
          );
        } else {
          let adsTranData = await TableSchema.get(
            {
              where: {
                adId: getData.id,
                userId: getData.userId,
                payment_status: "paid",
              },
              order: [["createdAt", "DESC"]],
            },
            Transactions
          );

          let adsTimingsData = await TableSchema.getAll(
            { where: { adId: getData.id } },
            AdsTimings
          );
          if (adsTimingsData.length && adsTranData) {
            let adsTopupData = await TableSchema.get(
              { where: { id: adsTranData.topupId } },
              Topups
            );
            let adsTimingsData = await TableSchema.getAll(
              { where: { adId: getData.id } },
              AdsTimings
            );
            for (let day = 0; day < adsTopupData.days; day++) {
              for (let index = 0; index < adsTimingsData.length; index++) {
                const element = adsTimingsData[index];
                let getTimingsData = await TableSchema.get(
                  { where: { id: element.timingId } },
                  Timings
                );
                if (getTimingsData) {
                  let startDateTIme = moment(
                    currentDate + " " + getTimingsData.startTime,
                    "YYYY-MM-DD HH:mm"
                  ).format("YYYY-MM-DD HH:mm");
                  let endDateTIme = moment(
                    currentDate + " " + getTimingsData.endTime,
                    "YYYY-MM-DD HH:mm"
                  ).format("YYYY-MM-DD HH:mm");
                  if (day != 0) {
                    startDateTIme = moment(
                      currentDate + " " + getTimingsData.endTime,
                      "YYYY-MM-DD HH:mm"
                    )
                      .add(day + 1, "days")
                      .format("YYYY-MM-DD HH:mm");
                    endDateTIme = moment(
                      currentDate + " " + getTimingsData.endTime,
                      "YYYY-MM-DD HH:mm"
                    )
                      .add(day + 1, "days")
                      .format("YYYY-MM-DD HH:mm");
                  }
                  await TableSchema.create(
                    {
                      adId: getData.id,
                      userId: getData.userId,
                      startDateTIme: startDateTIme,
                      endDateTIme: endDateTIme,
                      paidStatus: "1",
                    },
                    AdsPosts
                  );
                }
              }
            }
          }
        }
      }
      await TableSchema.update(
        { status: status },
        {
          where: { id: id },
        },
        Ads
      );
      return res.success({}, req.__("", "UPDATE_STATUS_ADS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  adminAddAds = async (req, res) => {
    try {
      for (let i = 0; i < 4; i++) {
        for (let index = 0; index < StateWithCity["alls"].length; index++) {
          const cityDatas = StateWithCity["alls"][index];
          let getData = await TableSchema.get(
            { where: { city: cityDatas.code.trim().toLowerCase() } },
            Ads
          );
          if (getData) {
            console.log(cityDatas.code);
          } else {
            const adsName = staticAdsName();
            const createPayload = {
              adsNo: await generateAdSeries(),
              userId: 1,
              title: adsName.title,
              slug: slugify(adsName.title),
              description: adsName.description,
              category: "escorts",
              address: cityDatas.code.trim().toLowerCase(),
              postal_code: Math.floor(Math.random() * 6),
              city: cityDatas.code.trim().toLowerCase(),
              state: cityDatas.region.trim().toLowerCase(),
              area: cityDatas.code.trim().toLowerCase(),
              contact_no: "7357580606",
              age: "25",
              email_address: "ramchoudhary5656@gmail.com",
              is_whatsapp: "0",
              is_call: "0",
              status: "publish",
              is_admin: "1",
            };
            let create = await TableSchema.create(createPayload, Ads);

            if (create) {
              await TableSchema.create(
                {
                  adId: create.id,
                  image_url: staticAdsImage(),
                },
                AdsImages
              );
              let startTime = moment().format("YYYY-MM-DD HH:mm");
              let endTime = moment()
                .add(12, "months")
                .format("YYYY-MM-DD HH:mm");
              await TableSchema.create(
                {
                  adId: create.id,
                  userId: create.userId,
                  startDateTIme: startTime,
                  endDateTIme: endTime,
                  paidStatus: "1",
                  is_admin: "1",
                },
                AdsPosts
              );
            }
          }
        }
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  adsArea = async (req, res) => {
    try {
      const groupedData = area.reduce((acc, { city, area }) => {
        if (!acc[city]) {
          acc[city] = [];
        }
        acc[city].push(area);
        return acc;
      }, {});

      for (const city in groupedData) {
        let getData = await TableSchema.getAll(
          { where: { city: city.toLowerCase() }, raw: true },
          Ads
        );
        if (getData.length) {
          for (let index = 0; index < getData.length; index++) {
            const ads = getData[index];
            if (groupedData[city][index]) {
              // console.log(`Area: ${groupedData[city][index]}`);
              await TableSchema.update(
                {
                  area: groupedData[city][index],
                },
                {
                  where: { id: ads.id },
                },
                Ads
              );
            }
          }
        } else {
          console.log(`City: ${city}`);
          console.log(`Areas: ${groupedData[city].join(", ")}`);
        }
      }

      return res.success({}, req.__("", "UPDATE_ADS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  metaAdd = async (req, res) => {
    try {
      await metaDataInsert();
      return res.success({}, req.__("", "UPDATE_META_CITY"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  extraTitle = async (req, res) => {
    try {
      let getData = await TableSchema.getAll({ where: {}, raw: true }, Ads);
      if (getData.length) {
        for (let index = 0; index < getData.length; index++) {
          const ads = getData[index];

          const services = [
            servicesAdded(),
            servicesAdded(),
            servicesAdded(),
            servicesAdded(),
            servicesAdded(),
          ];
          const extra_title = `${staticName()} ${randomUniqueName()} ${capitalize(
            ads.city
          )} ${uniqueName()}`;
          await TableSchema.update(
            {
              extra_title: extra_title,
              services: services.join(":"),
            },
            {
              where: { id: ads.id },
            },
            Ads
          );
        }
      }
      return res.success({}, req.__("", "UPDATE_ADS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new AdsController();
