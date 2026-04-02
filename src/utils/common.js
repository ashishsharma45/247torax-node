const FCM = require("fcm-push");
var fs = require("fs");
const moment = require("moment");
const db = require("../../lib/models");
const Notifications = require("../../lib/models").notifications;
const Users = require("../../lib/models").users;
const Ads = require("../../lib/models").ads;
const AdsPosts = require("../../lib/models").ads_posts;
const Cities = require("../../lib/models").cities;

const TableSchema = require("../services");
var cron = require("node-cron");
var multer = require("multer");
const Op = db.Sequelize.Op;
const logger = require("./logger");
const sequelize = require("sequelize");
const { city: cityData, state: stateData } = require("./settings");

cron.schedule(
  "59 55 23 * * *",
  () => {
    //console.log("running a task every minute");
    adsExpired();
  },
  {
    scheduled: true,
    timezone: "Asia/Calcutta",
  }
);
const adsExpired = async () => {
  try {
    const currentDate = moment().tz("Asia/Calcutta").format("yyyy-MM-DD");
    const adPostData = await TableSchema.getAll(
      {
        attributes: ["adId"],
        where: {
          [Op.and]: [
            sequelize.where(
              sequelize.fn("DATE", sequelize.col("endDateTIme")),
              "<=",
              currentDate // Replace with the specific date you want to match
            ),
          ],
        },
        group: ["adId"],
      },
      AdsPosts
    );
    if (adPostData.length != 0) {
      for (let index = 0; index < adPostData.length; index++) {
        const element = adPostData[index];

        await TableSchema.update(
          {
            status: "expired",
          },
          { where: { id: element.adId } },
          Ads
        );
      }
    }
  } catch (e) {
    // Log Errors
    logger.error(`${500} - [ 'getActivityProgress' ] - ${e}`);
    console.log(e);
  }
};
const generateRandomString = () => {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
};

var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let dir = "./public/uploads/";
    fs.exists(dir, (exist) => {
      if (!exist) {
        return fs.mkdir(dir, (error) => cb(error, dir));
      }
      cb(null, dir);
    });
    //cb(null, './public/uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });
const getPlatform = (req) => req.headers["x-platform"];
const getLanguage = (req) => req.headers["accept-language"];

const sendNotification = async (
  userID,
  type = "user",
  table_id,
  table_name,
  title,
  message
) => {
  try {
    if (type == "user") {
      const userData = await TableSchema.get({ where: { id: userID } }, Users);
      const notifyObj = {
        user_type: "0",
        title: title,
        description: message,
        from_id: userData.id,
        to_id: userData.id,
        table_name: table_name,
        table_id: table_id,
        is_read: false,
        is_status: false,
      };
      await TableSchema.create(notifyObj, Notifications);
      if (userData.device_token && userData.device_token != "") {
        if (
          userData.device_type == "Android" ||
          userData.device_type == "IOS"
        ) {
          let payload = { type: table_name };
          payload.message = message;
          payload.title = title;
          payload.order_id = table_id;
          const msg = {
            to: userData.device_token,
            collapse_key: "green",
            notification: {
              title: title,
              body: message,
            },
            data: payload,
          };
          const fcm = new FCM(process.env.USER_FCM);
          try {
            let send = await fcm.send(msg);
            console.log("success", send);
          } catch (error) {
            console.log("error", error);
          }
        }
      }
    }
  } catch (e) {
    // Log Errors
    console.log(e);
  }
};
const getPagination = async (page, size) => {
  const limit = size ? +size : 3;
  if (page == 1) {
    var offset = 0;
  } else {
    var offset = page ? (page - 1) * limit : 0;
  }
  return { limit, offset };
};
const getPaginationData = async (datas, page, limit) => {
  const { count: totalItems, rows: docs } = datas;
  const currentPage = page ? +page : 0;
  const totalPages = Math.ceil(totalItems / limit);

  return {
    total: totalItems,
    result: docs,
    page: totalPages,
    limit,
    currentPage,
  };
};

const sortByOrder = (sortBy) => {
  if (sortBy) {
    const sortArray = sortBy.split("_");
    const sortOrder = sortArray.at(-1);
    sortArray.pop();
    const sortField = sortArray.join("_");
    return { sortField, sortOrder: sortOrder === "asc" ? "ASC" : "DESC" };
  } else {
    return [["createdAt", "DESC"]];
  }
};
const orderString = (length, chars) => {
  var mask = "";
  if (chars.indexOf("A") > -1) mask += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (chars.indexOf("#") > -1) mask += "0123456789";
  var result = "";
  for (var i = length; i > 0; --i)
    result += mask[Math.round(Math.random() * (mask.length - 1))];
  return result;
};
const generateAdSeries = async () => {
  const nameSpace = "AD";
  const latestStore = await TableSchema.get(
    {
      order: [["createdAt", "DESC"]],
    },
    Ads
  );

  let lastId = latestStore ? latestStore.id + 1 : 1;

  const zeroPadding = "0".repeat(7 - lastId.toString().length);
  const year = new Date().getFullYear();

  const noSeries = `${nameSpace}${year}-${orderString(
    1,
    "A"
  )}${zeroPadding}${lastId}`;
  return noSeries;
};

const formatAMPM = (date) => {
  var hours = date.getHours();
  var minutes = date.getMinutes();
  var ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours < 10 ? "0" + hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? "0" + minutes : minutes;
  var strTime = hours + ":" + minutes + " " + ampm;
  return strTime;
};
const slugify = (text) => {
  text = text.toString().toLowerCase().trim();

  const sets = [
    { to: "a", from: "[ÀÁÂÃÄÅÆĀĂĄẠẢẤẦẨẪẬẮẰẲẴẶἀ]" },
    { to: "c", from: "[ÇĆĈČ]" },
    { to: "d", from: "[ÐĎĐÞ]" },
    { to: "e", from: "[ÈÉÊËĒĔĖĘĚẸẺẼẾỀỂỄỆ]" },
    { to: "g", from: "[ĜĞĢǴ]" },
    { to: "h", from: "[ĤḦ]" },
    { to: "i", from: "[ÌÍÎÏĨĪĮİỈỊ]" },
    { to: "j", from: "[Ĵ]" },
    { to: "ij", from: "[Ĳ]" },
    { to: "k", from: "[Ķ]" },
    { to: "l", from: "[ĹĻĽŁ]" },
    { to: "m", from: "[Ḿ]" },
    { to: "n", from: "[ÑŃŅŇ]" },
    { to: "o", from: "[ÒÓÔÕÖØŌŎŐỌỎỐỒỔỖỘỚỜỞỠỢǪǬƠ]" },
    { to: "oe", from: "[Œ]" },
    { to: "p", from: "[ṕ]" },
    { to: "r", from: "[ŔŖŘ]" },
    { to: "s", from: "[ßŚŜŞŠȘ]" },
    { to: "t", from: "[ŢŤ]" },
    { to: "u", from: "[ÙÚÛÜŨŪŬŮŰŲỤỦỨỪỬỮỰƯ]" },
    { to: "w", from: "[ẂŴẀẄ]" },
    { to: "x", from: "[ẍ]" },
    { to: "y", from: "[ÝŶŸỲỴỶỸ]" },
    { to: "z", from: "[ŹŻŽ]" },
    { to: "-", from: "[·/_,:;']" },
  ];

  sets.forEach((set) => {
    text = text.replace(new RegExp(set.from, "gi"), set.to);
  });

  return text
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^-a-zа-я\u0370-\u03ff\u1f00-\u1fff]+/g, "") // Remove all non-word chars
    .replace(/--+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
};

const staticAdsImage = () => {
  const adsImage = [
    "85-watermark-1710523728298-IMG_0305.webp",
    "85-watermark-1710523728372-IMG_0304.webp",
    "85-watermark-1710523728437-IMG_0303.webp",
    "85-watermark-1710523728513-IMG_0302.webp",
    "86-watermark-1710523801353-IMG_0292.webp",
    "86-watermark-1710523801434-IMG_0293.webp",
    "86-watermark-1710523801493-IMG_0294.webp",
    "86-watermark-1710523801557-IMG_0295.webp",
    "87-watermark-1710523876966-IMG_0332.webp",
    "87-watermark-1710523878100-IMG_0331.webp",
    "87-watermark-1710523879101-IMG_0334.webp",
    "87-watermark-1710523879133-IMG_0335.webp",
    "65-watermark-1710657871094-IMG_0326.webp",
    "65-watermark-1710657871146-IMG_0325.webp",
    "65-watermark-1710657871190-IMG_0328.webp",
    "65-watermark-1710657871226-IMG_0327.webp",
    "94-watermark-1711036936991-IMG-20230720-WA0006.webp",
    "94-watermark-1711036937201-IMG-20230710-WA0009.webp",
    "94-watermark-1711036937217-IMG-20230702-WA0006.webp",
    "96-watermark-1712082118627-IMG_0303.webp",
    "96-watermark-1712082118646-IMG_0302.webp",
    "96-watermark-1712082118647-IMG_0306.webp",
    "96-watermark-1712082118673-IMG_0305.webp",
    "96-watermark-1712082118678-IMG_0304.webp",
    "97-watermark-1712381073695-IMG-20230721-WA0044.webp",
    "97-watermark-1712381073739-IMG-20230720-WA0006.webp",
    "98-watermark-1712381240105-IMG-20230721-WA0043.webp",
    "98-watermark-1712381240272-IMG-20230720-WA0006.webp",
    "99-watermark-1712381978249-IMG-20230710-WA0003.webp",
    "99-watermark-1712381978287-IMG-20230705-WA0074.webp",
  ];

  const randomIndex = Math.floor(Math.random() * adsImage.length);
  return adsImage[randomIndex];
};
const staticAdsName = () => {
  const dataTitle = [
    {
      title: "No advance cash on delivery ",
      description:
        "<p>Best service in your area ..best girls ....best deals for u ..beautiful girls ..no advance ..no cheating ...better service</p>",
    },
    {
      title: "No Advance cash on delivery available",
      description:
        "<p>Best service in All City.&nbsp; A one staff all City available&nbsp;</p><p>All girls are available no cheating&nbsp;</p>",
    },
    {
      title: "Call girl service safe and secure service ",
      description:
        "<p>Fully sexy girls hot girls full enjoy 24 hours in cheap price safe and secure service</p>",
    },
    {
      title: "No advance only cash on delivery safe and secure service ",
      description:
        "<p>Call girl with free home delivery at your door without extra charges</p>",
    },
    {
      title: "Full enjoy without advance payment",
      description:
        "<p>Enjoy sexual lyf with our fully sexy girls at full night on cheap price</p>",
    },
    {
      title:
        "CASH on delivery no any advance payment Full payment cash on delivery ",
      description:
        "<p>Fully independent call girls are available full night with rare sex</p>",
    },
    {
      title: "Cod available no advance payment Full payment cash on delivery ",
      description:
        "<p>Fully sexy girls available here at low prices without advance money</p>",
    },
    {
      title:
        "Full night enjoy no advance payment Full payment cash on delivery ",
      description:
        "<p>Enjoy your sex lyf with our beautiful girls without taking advance money</p>",
    },
    {
      title: "No advance payment direct pay to girl",
      description:
        "<p>Enjoy newly escourt girls with no advance full night enjoy with girls</p>",
    },
    {
      title:
        "No Advance payment cash on delivery full safe and secure service ",
      description:
        "<p>Newly added in our escourt service good and best service fo you&nbsp;</p>",
    },
    {
      title:
        "THE ROYAL ESCORT - HARD SEX 100% SAFE AND SECURE DOORSTEP OUTCALL AND INCALL AVAILABLE IN",
      description:
        "<p>Sexy girls in your city with our room and hotel your choose also your hotel and enjoy sexy girls</p>",
    },
    {
      title: "CASH on delivery Dirket genuine service ",
      description:
        "<p>If u want sexy girls in your city then join us we will provide u fully sexy girls</p>",
    },
    {
      title:
        "image counter 1/2 High profile college girl models and house wife available in all",
      description:
        "<p>We will provide you sexy girls at low price in your city fully independent college girls</p>",
    },
    {
      title: "No any advance payment dirket pay to the girl ",
      description:
        "<p>No any advance payment Full payment cash on delivery full service genuine service no Any additional charges&nbsp;</p>",
    },
    {
      title: "Full payment pay to the girl cash on delivery ",
      description:
        "<p>No any advance payment Full payment cash on delivery no any additional charges full safe and secure service&nbsp;</p>",
    },
    {
      title: "No any advance payment Full payment cash ",
      description:
        "<p>No any advance payment Full payment cash on delivery no any advance payment Full payment cash on delivery no any advance payment Full payment cash&nbsp;</p>",
    },
    {
      title: "Payment cash on delivery so please massage me on WhatsApp ",
      description:
        "<p>No any advance payment Full payment cash on delivery no any advance payment Full payment cash safe and secure service&nbsp;</p>",
    },
    {
      title: "Cash on delivery available no advance payment call girl ",
      description:
        "<p>No any advance payment Full payment cash on delivery no any additional charges full safe and secure service&nbsp;</p>",
    },
    {
      title: "No additional charge full payment cash on delivery ",
      description:
        "<p>No any advance payment Full payment cash on delivery no any advance payment Full payment cash on delivery&nbsp;</p>",
    },
    {
      title:
        "HOME AND HOTEL SERVICE AVAILABLE FULL SAFE AND SECURE SERVICE AVAILABLE",
      description: "<p>call girl service in pune&nbsp;maharashtra</p>",
    },
    {
      title:
        "FULL CASH PAYMENT CALL GIRLS SARVICE FULL SAFE AND SECURE TRUSTED GENUINE SARVISE",
      description:
        "<p><br></p><p><br></p><p><br></p><p><br>FULL CASH PAYMENT CALL GIRLS SARVICE FULL SAFE AND SECURE TRUSTED GENUINE SARVISE</p><p><br></p><p><br></p>",
    },
    {
      title: "DOOR STEP FEMALE ESCORT SERVICE IN ALL OVER AVAILABLE",
      description:
        "<p><br>DOOR STEP FEMALE ESCORT SERVICE IN ALL OVER AVAILABLE</p>",
    },
    {
      title: "NO ADVANCE DIRECT PAYMENT TO Massage Call  WhatsApp me ",
      description:
        "<p><br>NO ADVANCE DIRECT PAYMENT TO Massage Call  WhatsApp</p>",
    },
    {
      title: "HAND TO HAND PAYMENT NO ADVANCE PAYMENT ",
      description:
        "<p>HAND TO HAND CASH NO ADVANCE NO ONLINE PAYMENT 100% Genuine SERVICE AVAILABLE Only cash payment available  Details Pls call Me out call call se<br>Massage girl service genui<br><br></p>",
    },
    {
      title: "No Advance Cash Payment Bengaluru massage Girls",
      description:
        '<p><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">HELLO GENTLEMAN CALL &amp;WHATSAPP = ONLY GENUINE PERSON DON\'T TIME WASTE GENUINE PERSON ENJOY</span><br></p>',
    },
    {
      title:
        "HOTEL & HOME SERVICES INDEPENDENT GIRLS massage IN TOP CLASS ESCORT SERVICE DOORSTEP AVAILABLE WHATSAPP ME",
      description:
        '<p><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">Whatsapp BEST massage SERVICE IN/OUT CALL LOW RATE CALL&nbsp; we have a lot of horny call girl in in our team. Who can give massive sexual pleasure to their client\'s. Our high profile massage are not only for sexual pleasure they also give a girl friend like experience. These experienced escort girls are from various cities of India and foreigner girls also available for your hungry needs. It\u2019s all your choice to select the girl as per your desire and we make sure you will enjoy every moment with lots of fun and excitement.</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">We offer both Incall and Outcall service available 24x7. We guaranty full satisfaction LOW RATE FELL THE HEAVENLY TOUCH WITH ALL POSITION ....WAIT TO SUCK YOUR BODY</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">Our massage profiles</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">\u2022College Girls</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">\u2022Housewives</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">\u2022High Profile Girls</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">\u2022Ramp Models</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">\u2022Foreigner Girls no</span><br style="margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;"><span style="color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;">Our massage&nbsp;</span><br></p>',
    },
    {
      title: "Cash Escorts Russian At Indian Model Service",
      description:
        "Call 9689-688-980 Married Babhi Aunty Available For Fun In Katraj Call Girls Swargate Magarpatta Kothrud Navle Bridge Sinhagad Road Warje Bavdhan Pashan Baner Balewadi Wakad Hinjwadi Nigdi Ravet Shivaji Nagar Deccan Gymkhana Pune Staion Kharadi Mundhwa Camp Viman Nagar Koregaon Park Kalyani Nagar Lohegaon Pune Airport Khadki Yevlewadi Undri Pisoli Saswad Dehu Manterwadi Dhankwadi Balaji Nagar Karve Nagar Dehu Pimprigaon Pimple Saudagar Pimpri Chinchwad All Our Pune\r\n\r\n\r\nService Available In 24x7 Hrs.\r\n\r\n\r\n\r\nIncall & Outcall Service\r\n\r\n\r\n\r\nHome & Hotels Service\r\n\r\n\r\n\r\nNo Advance Only Hand Cash Payment\r\n\r\n\r\n\r\nType Of Staff: College Girls\r\n\r\n\r\n\r\nWorking Women\r\n\r\n\r\n\r\nHiFi Model\r\n\r\n\r\n\r\nHousewife\r\n\r\n\r\n\r\nMarathi Girls\r\n\r\n\r\n\r\nMarried Girls",
    },
    {
      title:
        "Want to meeting with female and hours wife and girls club in asansol. ",
      description: "Only serious parson contact me my WhatsApp number.... ",
    },
    {
      title:
        "If you search escort service full cash payment to girl hand then call/msg me Full satisfied and full copretive service only",
      description:
        "If you search escort service full cash payment to girl hand then call/msg me\r\nFull satisfied and full copretive service only",
    },
    {
      title: "Call girl in cheap price ",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items</p>",
    },
    {
      title: "Call girl in cheap price no cheating",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items&nbsp;</p>",
    },
    {
      title: "Call girl in very cheap price no cheating",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items&nbsp;</p>",
    },
    {
      title: "Call girl in very cheap price ",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items&nbsp;</p>",
    },
    {
      title: "Call girl in your city at cheap price",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items&nbsp;</p>",
    },
    {
      title: "Call girl in your city at best price",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items&nbsp;</p>",
    },
    {
      title: "Superb and beautiful girls",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items good looking</p>",
    },
    {
      title: "Superb and beautiful",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items good looking</p>",
    },
    {
      title: "Superb and beautiful girls Ajmer Road",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items good looking</p>",
    },
    {
      title: "Superb and beautiful girls",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items good looking</p>",
    },
    {
      title: "Superb and beautiful girls",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items good looking</p>",
    },
    {
      title: "Superb and beautiful girls",
      description:
        "<p>very cheap price we provide call girls No cheating Very luxury items good looking</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All ",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE\r\n\r\n</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All ",
      description: "<p>Home &amp; Hotel Only Cash Payment In All Hyderabad</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All ",
      description: "<p>Home &amp; Hotel Only Cash Payment In All Hyderabad</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All",
      description: "<p>Home &amp; Hotel Only Cash Payment In All Hyderabad</p>",
    },
    {
      title:
        "BEST VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH ME",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "BEST VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH ME",
      description:
        "<p>CALL ME SAFE&amp; SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL&amp; OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL</p>",
    },
    {
      title:
        "BEST VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH ME",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "BEST VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH ME",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "BEST VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH ME",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "BEST VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH ME",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "BEST VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH ME",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "TODAY LOW PRICE 100% SAFE AND SECURE GENUINE CALL GIRL AFFORDABLE PRICE CALLme",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "TODAY LOW PRICE 100% SAFE AND SECURE GENUINE CALL GIRL AFFORDABLE PRICE CALLme",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "TODAY LOW PRICE 100% SAFE AND SECURE GENUINE CALL GIRL AFFORDABLE PRICE CALLme",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title:
        "VIP HIGH REQUIRED CALL GIRL SERVICE CHEAP RATE 24 HOURS AVAILABLE CALL ME NOW AND ENJOY WITH",
      description:
        "CALL ME SAFE& SECURE HIGH CLASS SARVICE AFFORDABLE RATE HUNDRED PRESENT SATAFICATION UNLIMITED ENJOY MENT TIME FOR MODEL / TEEN ESCORT AGENCY\r\n* CALL USE HIGH CLASS LUXRY AND PREMIUM ESCORT AGENCY WE PROVIDE WILL EDUCATED ROYAL CLASS FEMALE HIGH CLASS ESCORT AGENCY OFFERING EIGHT OF HIGH CLASS ESCORT SERVICE IN THE SARVEL NEARBY ALL PLACE\r\n*** GET HIGH PROFILE QUEEN WELL EDUCATED GOOD LOOKING FULL COOPERATIVE MODEL SARVICE YOU CAN SEE ME COMPATIBLE HOTELS I CAN VISIT YOUR SARVICE AVAILABLE HOTEL IN ALL\r\n** TO ENJOY WITH HOT AND SEXY GIRL\r\n** We ARE PROVIDING MODEL\r\nRUSSIA MODEL\r\nFOREIGNER MODEL\r\nCOLLEGE GIRL\r\nHOUSE WAIF\r\nRAMP MODELS\r\nFOREIGNER AND ANY MANY\r\nMORE...INCALL& OUT CALL AVAILABLE\r\n*** INDEPENDEN PROVIDE GIRL AND HOUSE WAIF\r\nA LEVEL (FIVE STAR ESCORT SERVICE)\r\n* STRIP-TEASE\r\n** BBBJ (BAREBACKE BLOW JOB)\r\n*** BJ (BLOW JOB WITHOUT CONDOM A CONDOM)\r\n**** SPECIAL MESSAGE\r\n*** ORAL SEX WITH NON CONDOM\r\n**** COME ON BODY\r\nWHATSAPP\r\nCALL",
    },
    {
      title: "No advance payment genuine service VIP top model ",
      description:
        "SAFE AND SECURE SERVICE WITH AFFORDABLE RATE\r\n\r\n100%SATISFACTION SERVICE UNLIMITED ENTERTAINMENT\r\n\r\nMY FIRST PRORITY IS SATISFIED SERVICE\r\n\r\nNOTE: DON'T WASTE YOUR MONEY AND ALSO TIME IN SOME OTHER\r\n\r\nAGENT WHEN YOUR PLACE REALLY UPSET LOSSING OUT BOTH\r\n\r\nMONEY AND FUN. OK TRY WITH ME ONCE THEN YOU VISIT WILL\r\n\r\nBE REGULAR TO ME SO HURRY UP\r\n\r\nFULL SAFE AND SECURE Service Available NOW",
    },
    {
      title: "100% Trusted Call Girls In  VIP Booking Escorts Agency",
      description:
        "CASH ON DELIVERY FULL CASH PAYMENT REAL GENUINE ESCORT SERVICE",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All ",
      description: "<p>Home &amp; Hotel Only Cash Payment In All </p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title: "Only cash payment genuine service vip service ",
      description:
        "SAFE AND SECURE SERVICE WITH AFFORDABLE RATE\r\n\r\n100%SATISFACTION SERVICE UNLIMITED ENTERTAINMENT\r\n\r\nMY FIRST PRORITY IS SATISFIED SERVICE\r\n\r\nNOTE: DON'T WASTE YOUR MONEY AND ALSO TIME IN SOME OTHER\r\n\r\nAGENT WHEN YOUR PLACE REALLY UPSET LOSSING OUT BOTH\r\n\r\nMONEY AND FUN. OK TRY WITH ME ONCE THEN YOU VISIT WILL\r\n\r\nBE REGULAR TO ME SO HURRY UP\r\n\r\nFULL SAFE AND SECURE Service Available NOW",
    },
    {
      title: "High profile college girls model escort agency ",
      description:
        " Safe & Secure High Class Services Affordable Rate 100% Satisfaction, Unlimited Enjoyment. Any Time for Model/service in High class luxury and premium service .Educated, Royal Class Femel Get High Profile, service queens , Well Educated , Good Looking , Full Cooperative Model Services. you can see me at my comfortable Hotels or I can visit you in hotel Our Service Available IN All SERVICE, 3/5/7 STAR HOTEL , In call /Out call Service.24 hrs\r\n\r\nLactation- all Hyderabad \r\n",
    },
    {
      title: "High profile college girls model escort agency ",
      description:
        " Safe & Secure High Class Services Affordable Rate 100% Satisfaction, Unlimited Enjoyment. Any Time for Model/service in High class luxury and premium service .Educated, Royal Class Femel Get High Profile, service queens , Well Educated , Good Looking , Full Cooperative Model Services. you can see me at my comfortable Hotels or I can visit you in hotel Our Service Available IN All SERVICE, 3/5/7 STAR HOTEL , In call /Out call Service.24 hrs\r\n\r\nLactation- all Hyderabad \r\n",
    },
    {
      title:
        "SANJANA   CASH PAY GENUINE PROVIDES GOOD GUALITY EDUCATED PROFILE AT VERY PRICE 100% SAFE AND ORIGINAL.CALL GIRLS HOT AND SEXY INDEPENDENT ESCORTS IN SHORT TIME OR FULL NIGHT UNLIMITED ENJOY GENUINE",
      description:
        "SANJANA CASH PAY GENUINE PROVIDES GOOD GUALITY EDUCATED PROFILE AT VERY PRICE 100% SAFE AND ORIGINAL.CALL GIRLS HOT AND SEXY INDEPENDENT ESCORTS IN SHORT TIME OR FULL NIGHT UNLIMITED ENJOY GENUINE",
    },
    {
      title:
        "SANJANA   CASH PAY GENUINE PROVIDES GOOD GUALITY EDUCATED PROFILE AT VERY PRICE 100% SAFE AND ORIGINAL.CALL GIRLS HOT AND SEXY INDEPENDENT ESCORTS IN SHORT TIME OR FULL NIGHT UNLIMITED ENJOY GENUINE",
      description:
        "SANJANA CASH PAY GENUINE PROVIDES GOOD GUALITY EDUCATED PROFILE AT VERY PRICE 100% SAFE AND ORIGINAL.CALL GIRLS HOT AND SEXY INDEPENDENT ESCORTS IN SHORT TIME OR FULL NIGHT UNLIMITED ENJOY GENUINE",
    },
    {
      title: "Cash payment genuine service ",
      description: "Cash payment genuine service escort service ",
    },
    {
      title:
        "NO ADVANCE HAND TO HAND CASH PAYMENT HAND TO HAND CASH PAYMENT FULL BODY TO BODY MASSAGE PRIVATE DECENT COLLEGE GIRL MODEL HOUSEWIFE ALL",
      description:
        "<p>NO ADVANCE HAND TO HAND CASH PAYMENT HAND TO HAND CASH PAYMENT FULL BODY TO BODY MASSAGE PRIVATE DECENT COLLEGE GIRL MODEL HOUSEWIFE ALL Full safe and secure service</p>",
    },
    {
      title: "Independent Yashika With Big Boobs And Hotel Service",
      description:
        "I'm Yashika, a beautiful 22-year-old professional escort. I want to give you the best experience possible; we will share moments of mutual pleasure, which will be amazing. Make me feel relaxed and I will give you the most enjoyable hours of your life; I believe you will return to my bed soon. My energetic nature ensures unforgettable experiences, and I am eager to spend every moment with you in your bed",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description: "<p>Home &amp; Hotel Only Cash Payment In All Hyderabad</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description: "<p>Home &amp; Hotel Only Cash Payment In All</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description: "<p>Home &amp; Hotel Only Cash Payment In All Hyderabad</p>",
    },
    {
      title: "Home & Hotel Only Cash Payment In All",
      description:
        "<p>ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description: "<p>Home &amp; Hotel Only Cash Payment In All Hyderabad</p>",
    },
    {
      title:
        "ONLY CASH PAYMENT HERE HAND TO LADY ESCAPE FROM FRAUDSTERS SAFE AND SECURE",
      description: "<p>Home &amp; Hotel Only Cash Payment In All Hyderabad</p>",
    },
    {
      title:
        "Telugu Meet the Hottest Hyderabad Call Girls for Unforgettable Nights",
      description:
        "I am independent call girl living alone looking honest and genuine guys for fun and enjoyment. I am available for both incall and outcall services at low charges. So, without any hesitation pick your cell phone and book me for shot and night services.I am really very active in bed, I like work hard at it and above all leave my lovers very satisfied. I'll offer you the most pleasurable adventure. Once I am done with you, you will be feeling ve..",
    },
    {
      title: "Meet the Hottest Call Girls for Unforgettable Nights",
      description:
        "I am independent call girl living alone looking honest and genuine guys for fun and enjoyment. I am available for both incall and outcall services at low charges. So, without any hesitation pick your cell phone and book me for shot and night services.I am really very active in bed, I like work hard at it and above all leave my lovers very satisfied. I'll offer you the most pleasurable adventure. Once I am done with you, you will be feeling ve..",
    },
    {
      title:
        "I am preeti sharma no real meet No time west Video SEX Call 600 for 30 min no real meet No time west Video SEX Call 600 for 30 min 300",
      description:
        "I Am Sweet African Girl Here To Give You The Best-in-Class Sex Services",
    },
    {
      title:
        "OPEN VIDEO CALL SERVICE AND AUDIO CALL SERVICE AND SEXY CHAT AVAILABLE",
      description:
        "I Am Sweet African Girl Here To Give You The Best-in-Class Sex Services",
    },
    {
      title:
        "BOOM BOOM Russian Slim-fit Bubble Butt Super Ultimate International level service Call Now or WhatsApp",
      description: "Genuine House Wife Low Price Available",
    },
    {
      title: "CALL GIRL ESCORT SERVICE VIP TOP MODEL SAFE",
      description:
        "High Profile Lady Call Girls And Hot And home service call girl available",
    },
    {
      title: "CALL GIRL ESCORT SERVICE VIP TOP MODEL SAFE",
      description: "Genuine House Wife Low Price Available",
    },
    {
      title:
        "OPEN VIDEO CALL SERVICE AND AUDIO CALL SERVICE AND SEXY CHAT AVAILABLE",
      description:
        "Rehana, a Vibrant College Student, Seeks a Meaningful Relationship",
    },
    {
      title: "NO ADVANCE 24 X 7 DOORSTEP GENUINE SERVICE HOTEL SERVICES",
      description:
        "I am preeti sharma no real meet No time west Video SEX Call 600 for 30 min no real meet No time west Video SEX Call 600 for 30 min 300",
    },
    {
      title: "Safe and secure high-profile call girl offered at low rates",
      description:
        "Rehana, a Vibrant College Student, Seeks a Meaningful Relationship",
    },
  ];

  const randomIndex = Math.floor(Math.random() * dataTitle.length);
  return dataTitle[randomIndex];
};

const metaDataInsert = async () => {
  let description = `<h2><strong style="font-weight:normal;" id="docs-internal-guid-a5a772da-7fff-0d54-1ee7-137c813fc954"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 20pt;">Best Call Girls Service in {{CITYNAME}} </span></strong></h2>
  
  <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-11d69813-7fff-8a48-efd8-c6d0acbe2db9"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">We all have some sexual desires and fantasies. It is very common. Everybody does and some can express it with their loved ones. For ones who are all alone, they can also have the chance to feel and be part of an experience worth remembering.&nbsp;</span></strong></p>
  <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-11d69813-7fff-8a48-efd8-c6d0acbe2db9"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Modern relationships are complex and you need to be committed. In case you need freedom after boredom, consider taking the services from the best </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">. Visit the website of 247 Torax to select the best friend you need for your enjoyment and relaxation. </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Tamil call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;"> play a vital role in the adult entertainment industry as they offer social friendship, intimacy, and massage services. Our friends are popular for their discretion and the ability to adapt to different situations as per your needs and preferences.&nbsp;</span></strong></p><br class="Apple-interchange-newline">
  <h2><strong style="font-weight:normal;" id="docs-internal-guid-8b571bfb-7fff-e663-49b0-82d61962bf05"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 16pt;">Cheap Call Girl Service In {{CITYNAME}}</span></strong></h2><br>
  
  <p><strong style="font-weight:normal;" id="docs-internal-guid-ec176937-7fff-16e6-b8f2-0aa0918f3e01"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Russian call girls in {{CITYNAME}} </span></strong><strong style="font-weight:normal;" id="docs-internal-guid-ec176937-7fff-16e6-b8f2-0aa0918f3e01"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">are more than physical satisfaction. Your close mates offer emotional connection and intimacy through meaningful conversations with you. When you build a strong relationship or intimacy chances with a <a href="https://247torax.com/escorts/">call girl</a> from 247 Torax, this results in a deep level of understanding and connection. Moreover, our girls increase the chances to be on your table.&nbsp; Consider respecting your friends as they are also humans.&nbsp;</span></strong>
  </p>
  
  <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-ec176937-7fff-16e6-b8f2-0aa0918f3e01"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Your companion can offer sexual activities like blowjobs which you have always wanted. Imagine yourself when the special person soaks honey from your little pipe. Oops! It might be huge as well.&nbsp;</span></strong></p>
  <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-ec176937-7fff-16e6-b8f2-0aa0918f3e01"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">It is important to communicate properly with your friend before moving forward. Every party must be ready to offer each the best possible orgasm and other sexual satisfaction. This is beneficial in creating a safe and secure environment for you.&nbsp;</span></strong></p>
  <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-ec176937-7fff-16e6-b8f2-0aa0918f3e01"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Sexy girls is what men have always needed and still need. You can imagine a girl with god-like curves and having an athletic physique. The features mentioned depends on the fertility, health and attractiveness. Recognize and appreciate the different body types. This boosts the self-confidence and body positivity between the friends with lot of benefits.&nbsp;</span></strong></p>
  <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-ec176937-7fff-16e6-b8f2-0aa0918f3e01"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Well, men are carried away with physical attributes like softness, grace and elegance. The facial features, smooth skin and gentle body movements attract men. Think of your carved loved ones walking straight into your room and giving you signs to see and acknowledge their beauty in your own ways. 247 Torax allows you to enjoy these as per the physical and sexual levels.</span></strong></p><br>`;

  let jsValue = `<h2><strong style="font-weight:normal;" id="docs-internal-guid-8a22ad1b-7fff-5647-3ec0-15066914d55c"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 16pt;">Independent Call Girl in {{CITYNAME}} with photo</span></strong></h2>
 
    <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-fc91cba1-7fff-91d5-3518-a8eccf6a780e"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Desires are the factor that has brought amazing people like you to us. Several </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">kannada call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;"> are available with 247 Torax. Consider taking their services and enjoy their company. </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Independent call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;"> work for their own needs, and there are standard rates and schedules. We can manage the bookings and offer the best security. If you have any need for professionals, take our services and fulfill your dreams.&nbsp;</span></strong></p>
    <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-fc91cba1-7fff-91d5-3518-a8eccf6a780e"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Your close and intimate friends offer friendship, intimate encounters, and company at social events. We offer professional service to make sure that you receive confidence and satisfaction from the person of your choice. You might be traveling and in need of friends who can help you physically and give you a heavenly experience like no other. Imagine yourself getting the comfort that you have always wanted from your loved ones but did not have the chance to get it.&nbsp;</span></strong></p>
    <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-fc91cba1-7fff-91d5-3518-a8eccf6a780e"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Our girls focus on safety, discretion, and professionalism in their services. We follow the best guidelines for the clients. You can build long-term relationships with them as per your trust and respect. This keeps us and them a lot ahead in this particular sector.&nbsp;</span></strong></p>
    <h2 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:6pt;"><strong style="font-weight:normal;" id="docs-internal-guid-fc91cba1-7fff-91d5-3518-a8eccf6a780e"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 16pt;">Cheap Call Girls in {{CITYNAME}}</span></strong></h2>
    <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-fc91cba1-7fff-91d5-3518-a8eccf6a780e"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">The </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">{{CITYNAME}} College call girls</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;"> from 247 Torax have been showing a high level of expertise in the field. They are attentive and provide a non-judgemental environment for the interaction. The communication skills of your friends are exceptional. You can feel comfortable and relaxed during the time. Consider getting a positive experience in the meeting. This can be a unique chance to meet and engage with someone irrespective of the social circles. Your friends with multiple benefits have been professional and dedicated to their work.&nbsp;</span></strong></p>
    <p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-fc91cba1-7fff-91d5-3518-a8eccf6a780e"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">The </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">best call girls in {{CITYNAME}} </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">satisfy friendship needs, experience intimacy, and enjoy a social event with your partner. You can perform and deliver as per your capability and no one can judge you. What is better than this?</span></strong></p>
    <h2 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:6pt;"><strong style="font-weight:normal;" id="docs-internal-guid-fc91cba1-7fff-91d5-3518-a8eccf6a780e"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 16pt;">FAQs About Call Girls in {{CITYNAME}}</span></strong></h2>
    <h3 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-921f6026-7fff-fc4e-8179-95daf3784bd5"><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 13pt;">Are call girls only available for physical intimacy?</span></strong></h3><p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-921f6026-7fff-fc4e-8179-95daf3784bd5"><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Beyond only providing sexual intimacy, the </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">best call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;"> can also provide friendship and social gatherings.&nbsp;</span></strong></p>
    <h3 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-921f6026-7fff-fc4e-8179-95daf3784bd5"><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 13pt;">Are call girls independent, or do they work for agencies?</span></strong></h3><p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><strong style="font-weight:normal;" id="docs-internal-guid-921f6026-7fff-fc4e-8179-95daf3784bd5"><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Make an informed choice by checking out the utilization arrangements of </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Kannada call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">, as they'll be independent or employed by agencies. When interacting with call girls, confine mind that safety, discretion, and communication come first.</span></strong></p>
    <h3 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:16pt;margin-bottom:4pt;"><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 13pt;">What are the main ethical implications of engaging with call girls?</span></h3><p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:0pt;margin-bottom:0pt;"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">The </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">cheap call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;"> must respect you and vice versa. It is important to respect boundaries. Moreover, this results in a positive and ethical experience for everyone.&nbsp;</span></p>
    <h3 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 13pt;">Are call girls required to undergo health screenings?</span></h3><p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Regular health checks are generally mandatory for </span><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">independent call girls in {{CITYNAME}} </span><span style="font-family: Arial, sans-serif; color: rgb(14, 16, 26); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">so as to guard both themselves and their customers.</span></p>
    <h3 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:4pt;"><span style="font-family: Arial, sans-serif; color: rgb(67, 67, 67); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 14pt;">Can I request specific services from a call girl?</span></h3><p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">You might request specific services from </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">cheap call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">. This depends on your needs and preferences. Consider discussing expectations and wishes before making any move. This guarantees that you will be satisfied with the services they provide you.&nbsp;</span></p>
    <h3 dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:4pt;"><span style="font-family: Arial, sans-serif; color: rgb(67, 67, 67); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 14pt;">Can I use call girl services with a friend?</span></h3><p dir="ltr" style="line-height:1.38;text-align: justify;margin-top:10pt;margin-bottom:0pt;"><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">Using call services with a friend is possible when you are ready to spend a little more money. Sexual and fantasy desire is the thing that you and your friend can get with the </span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 700; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">High-profile call girls in {{CITYNAME}}</span><span style="font-family: Arial, sans-serif; color: rgb(0, 0, 0); background-color: transparent; font-weight: 400; font-style: normal; font-variant: normal; text-decoration: none; vertical-align: baseline; white-space: pre-wrap; font-size: 11pt;">. It is important to ask the friend and call girl whether they are comfortable in doing so or not.</span></p></strong></p>
    
    <br>`;

  for (let index = 0; index < stateData.length; index++) {
    const state = stateData[index];
    let getCityData = await TableSchema.get(
      { where: { slug: state.name.toLowerCase() } },
      Cities
    );

    let descriptionText = description.replace(/{{CITYNAME}}/g, state.name);
    let secondText = jsValue.replace(/{{CITYNAME}}/g, state.name);

    if (!getCityData) {
      const createPayload = {
        name: state.name,
        slug: slugify(state.name),
        descriptions: descriptionText,
        h1Tag: "",
        second_description: secondText,
        small_description: "",
        escort_description: "",
        male_escort_description: "",
        massage_description: "",
      };
      await TableSchema.create(createPayload, Cities);
    }
  }

  for (let index = 0; index < cityData.length; index++) {
    const state = cityData[index];
    let getCityData = await TableSchema.get(
      { where: { slug: state.label.toLowerCase() } },
      Cities
    );

    let descriptionText = description.replace(
      /{{CITYNAME}}/g,
      capitalize(state.label)
    );
    let secondText = jsValue.replace(/{{CITYNAME}}/g, capitalize(state.label));

    if (!getCityData) {
      const createPayload = {
        name: capitalize(state.label),
        slug: slugify(state.label),
        descriptions: descriptionText,
        h1Tag: "",
        second_description: secondText,
        small_description: "",
        escort_description: "",
        male_escort_description: "",
        massage_description: "",
      };
      await TableSchema.create(createPayload, Cities);
    }
  }
  return true;
};
const capitalize = (title) =>
  title ? title.replace("-", " ").replace(/^./, title[0].toUpperCase()) : "";

module.exports = {
  sendNotification,
  getPlatform,
  getLanguage,
  upload,
  getPagination,
  getPaginationData,
  sortByOrder,
  generateRandomString,
  generateAdSeries,
  orderString,
  formatAMPM,
  slugify,
  adsExpired,
  staticAdsImage,
  staticAdsName,
  metaDataInsert,
  capitalize,
};
