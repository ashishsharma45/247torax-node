var _ = require("lodash");
let moment = require("moment");
//Model
const Topups = require("../../../lib/models").topups;
const Ads = require("../../../lib/models").ads;
const Blogs = require("../../../lib/models").blogs;
const Cities = require("../../../lib/models").cities;
const AdsImages = require("../../../lib/models").ads_images;
const Timings = require("../../../lib/models").timings;
const AdsPosts = require("../../../lib/models").ads_posts;
const ContactUs = require("../../../lib/models").contact_us;
const sequelize = require("sequelize");
const { Op, fn, col, literal } = require("sequelize");

// Model Schema Function
const TableSchema = require("../../services");
const {
  getPagination,
  getPaginationData,
  capitalize,
} = require("../../utils/common");
const StateWithCity = require("../../utils/StateWithCity");
const { city: cityData, state: stateData } = require("../../utils/settings");
const { sendMail } = require("../../../lib/mailer/index");
class HomeController {
  getListData = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const currentDate = moment().tz("Asia/Calcutta").format("yyyy-MM-DD");
      const adPostData = await TableSchema.getAll(
        {
          attributes: ["adId"],
          where: {
            paidStatus: "1",
            [Op.and]: [
              sequelize.where(
                sequelize.fn("DATE", sequelize.col("startDateTIme")),
                "<=",
                currentDate // Replace with the specific date you want to match
              ),
              sequelize.where(
                sequelize.fn("DATE", sequelize.col("endDateTIme")),
                ">=",
                currentDate // Replace with the specific date you want to match
              ),
            ],
          },
          group: ["adId"],
        },
        AdsPosts
      );
      const adIds = adPostData
        .filter((item) => item.adId)
        .map((item) => item.adId);

      var filterData = [{ status: "publish" }];
      if (params.city && params.city !== "") {
        filterData.push({
          city: {
            [Op.in]: [params.city],
          },
        });
      } else {
        // filterData.push({
        //   city: {
        //     [Op.in]: [
        //       "udaipur",
        //       "jaipur",
        //       "hyderabad",
        //       "mumbai",
        //       "bangalore",
        //       "pune",
        //       "chennai",
        //       "delhi",
        //       "ahmedabad",
        //       "vijayanagar",
        //       "vellore",
        //     ],
        //   },
        // });
        filterData.push({ is_top_rated: 1 });
      }
      if (adIds.length) {
        filterData.push({ id: { [Op.in]: adIds } });
      }
      var sortADS = [["createdAt", "DESC"]];

      const condition = {
        where: filterData,
        include: [{ model: AdsImages, as: "ads_images" }],
        order: params?.city ? sortADS : literal("RAND()"), // Add this line to order randomly
      };
      if (params?.city && params.city !== "") {
        condition["limit"] = 20;
      }
      const rawAdsData = await TableSchema.getAll(condition, Ads);

      const groupedAds = rawAdsData.reduce((acc, ad) => {
        if (!acc[ad.city]) {
          acc[ad.city] = ad;
        }
        return acc;
      }, {});

      const adsData = Object.values(groupedAds).slice(0, 8);
      var sort = [["event_date", "DESC"]];
      var filter = [];
      let latestBlogs = await TableSchema.getAll(
        { where: filter, order: sort, limit: 3 },
        Blogs
      );
      let result = {};
      if (params?.city && params.city !== "") {
        let getCityData = await TableSchema.get(
          { where: { slug: "home" } },
          Cities
        );
        result["home_description"] = {
          titleTag: getCityData.titleTag.replace(
            /{{CITY}}/g,
            capitalize(params.city)
          ),
          descriptionTag: getCityData.descriptionTag.replace(
            /{{CITY}}/g,
            capitalize(params.city)
          ),
          keywordTag: getCityData.keywordTag.replace(
            /{{CITY}}/g,
            capitalize(params.city)
          ),

          h1Tag: getCityData.h1Tag.replace(
            /{{CITY}}/g,
            capitalize(params.city)
          ),
          small_description: getCityData.small_description.replace(
            /{{CITY}}/g,
            capitalize(params.city)
          ),
          second_description: getCityData.second_description.replace(
            /{{CITY}}/g,
            capitalize(params.city)
          ),
          descriptions: getCityData.descriptions.replace(
            /{{CITY}}/g,
            capitalize(params.city)
          ),
        };
        result["adsData"] = rawAdsData;
      } else {
        result["adsData"] = adsData;
        result["latestBlogs"] = latestBlogs;
      }

      return res.success(result, req.__("", "SENT_ADMIN"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  getSearch = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const page = params?.page ? params?.page : 1;
      var sort = [["createdAt", "DESC"]];
      const size = params?.limit ? params?.limit : 2;
      let { limit, offset } = await getPagination(page, size);
      const { category, city, state } = params;
      const states = state;
      var filterData = [{ status: "publish" }];
      if (params.is_top_rated) {
        filterData.push({ is_top_rated: "1" });
      }
      let cityFound = [];
      if (category) {
        filterData.push({
          category: category,
        });
      }
      if (city && city != "") {
        filterData.push({
          city: city,
        });
      }
      let stateBy = {};

      if (states && states != "") {
        filterData.push({
          [Op.or]: [{ city: states }, { state: states }],
        });
      }

      const currentDate = moment().tz("Asia/Calcutta").format("yyyy-MM-DD");

      const adPostData = await TableSchema.getAll(
        {
          attributes: ["adId"],
          where: {
            paidStatus: "1",
            [Op.and]: [
              sequelize.where(
                sequelize.fn("DATE", sequelize.col("startDateTIme")),
                "<=",
                currentDate // Replace with the specific date you want to match
              ),
              sequelize.where(
                sequelize.fn("DATE", sequelize.col("endDateTIme")),
                ">=",
                currentDate // Replace with the specific date you want to match
              ),
            ],
          },
          group: ["adId"],
        },
        AdsPosts
      );

      const adIds = adPostData
        .filter((item) => item.adId)
        .map((item) => item.adId);

      if (adIds.length) {
        filterData.push({ id: { [Op.in]: adIds } });
      }
      const result = await TableSchema.findAndCountAll(
        {
          where: filterData,
          include: [{ model: AdsImages, as: "ads_images" }],
          order: sort,
          limit: limit,
          offset: offset,
        },
        Ads
      );
      const resultData = await getPaginationData(result, page, limit);
      if (cityFound.length) {
        let getCityData = await TableSchema.get(
          { where: { slug: cityFound[0].value.toLowerCase() } },
          Cities
        );
        resultData["description"] = getCityData?.descriptions;
        resultData["second_description"] = getCityData?.second_description;
      }

      const adsArea = await TableSchema.getAll(
        { attributes: ["state"], where: filterData },
        Ads
      );
      if (states) {
        const stateData = StateWithCity["alls"].filter(
          (item) => item.code === states.toLowerCase()
        );

        const adsStateData = adsArea
          .filter((item) => item.state) // Filter out any items without an area property
          .flatMap((item) => item.state.split(",")) // Split each area string by commas and flatten the resulting arrays
          .map((state) => state.trim()) // Trim whitespace from each area string
          .map(
            (state) =>
              state.charAt(0).toUpperCase() + state.slice(1).toLowerCase()
          ); // Capitalize the first letter of each area

        const uniqueAdsStateData = [...new Set(adsStateData)];
        if (uniqueAdsStateData.length || stateData.length) {
          const adsCity = await TableSchema.getAll(
            {
              attributes: ["city"],
              where: {
                state: stateData.length
                  ? stateData[0].region
                  : uniqueAdsStateData[0],
                city: { [Op.ne]: state },
              },
              order: literal("RAND()"), // Add this line to order randomly
              limit: 20, // Limit to 10 results
            },
            Ads
          );
          const adsCityData = adsCity
            .filter((item) => item.city) // Filter out any items without an area property
            .flatMap((item) => item.city.split(",")) // Split each area string by commas and flatten the resulting arrays
            .map((city) => city.trim()) // Trim whitespace from each area string
            .map(
              (city) =>
                city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()
            ); // Capitalize the first letter of each area

          const uniqueAdsCityData = [...new Set(adsCityData)];
          resultData["city"] = uniqueAdsCityData;
        }

        resultData["state"] = stateData.length
          ? stateData[0].region
          : uniqueAdsStateData;
      }

      return res.success(resultData, req.__("", "SEARCH_DATA"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  getDescription = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { city, state, page } = params;
      const states = city || state || page;
      var filterData = [{ status: "publish" }];
      const resultData = {};
      if (states) {
        let getCityData = await TableSchema.get(
          { where: { slug: states.toLowerCase() } },
          Cities
        );
        filterData.push({
          [Op.or]: [{ city: states }, { state: states }],
        });
        const adsArea = await TableSchema.getAll(
          { attributes: ["state"], where: filterData },
          Ads
        );
        if (getCityData) {
          resultData["description"] = getCityData?.descriptions;
          resultData["h1Tag"] =
            getCityData?.h1Tag ||
            `List of Call Girls in ${
              state ? capitalize(state) : "India"
            } | Verified with Number & Photo`;

          resultData["second_description"] = getCityData?.second_description;
          resultData["small_description"] =
            getCityData?.small_description ||
            `Life has many aspects to enjoy but one of the best you can get out of the Call Girl in ${
              state ? capitalize(state) : "India"
            } and nearby areas. Considering your interest which brings you here, is what we have for you. Find a unique and gorgeous escort girl with whom you can spend some quality time form the below adverts`;
          resultData["escort_description"] =
            getCityData?.escort_description ||
            "You will find only High Profile and Luxury models at our escort service on 247torax website. 247torax Escorts have more than 100+ Independent Call Girls working with their freedom with us. In simple words, our escort partner is offering High-Class Call Girls service at minimum rates.";
          resultData["male_escort_description"] =
            getCityData?.male_escort_description ||
            "247torax is your trusted Male Escort ( Playboy) service provider, dedicated to delivering excellence. We take pride in our commitment to reliability, efficiency, and customer satisfaction, ensuring that you receive top-notch service whenever you need it.";
          resultData["massage_description"] =
            getCityData?.massage_description ||
            "Appease in relaxation with 247torax body massage services. Whether it`s a long day or a restless night, our skilled therapists are here to soothe your stress away. Enjoy a rejuvenating experience at any hour, ensuring your well-being is our top priority.";

          resultData["titleTag"] =
            getCityData?.titleTag ||
            `${capitalize(
              state
            )} Call Girls: Book 24x7 Call Girls & Escort Services At 247torax`;
          resultData["descriptionTag"] =
            getCityData?.descriptionTag ||
            `Explore premium ${
              state ? capitalize(state) : "India"
            } call girl and escort services in ${
              state ? capitalize(state) : "India"
            }. Find beautiful, discreet Best call girls in ${
              state ? capitalize(state) : "India"
            } for a luxurious and unforgettable experience.`;
          resultData["keywordTag"] =
            getCityData?.keywordTag ||
            `Call girl ${capitalize(state)}, ${capitalize(
              state
            )} call girl service, Escort service ${capitalize(state)}`;
        } else {
          resultData[
            "h1Tag"
          ] = `List of Call Girls in India | Verified with Number & Photo`;
          resultData[
            "small_description"
          ] = `Life has many aspects to enjoy but one of the best you can get out of the Call Girl in ${
            state ? capitalize(state) : "India"
          } and nearby areas. Considering your interest which brings you here, is what we have for you. Find a unique and gorgeous escort girl with whom you can spend some quality time form the below adverts`;
          resultData["escort_description"] =
            "You will find only High Profile and Luxury models at our escort service on 247torax website. 247torax Escorts have more than 100+ Independent Call Girls working with their freedom with us. In simple words, our escort partner is offering High-Class Call Girls service at minimum rates.";
          resultData["male_escort_description"] =
            "247torax is your trusted Male Escort ( Playboy) service provider, dedicated to delivering excellence. We take pride in our commitment to reliability, efficiency, and customer satisfaction, ensuring that you receive top-notch service whenever you need it.";
          resultData["massage_description"] =
            "Appease in relaxation with 247torax body massage services. Whether it`s a long day or a restless night, our skilled therapists are here to soothe your stress away. Enjoy a rejuvenating experience at any hour, ensuring your well-being is our top priority.";

          resultData["titleTag"] = `${capitalize(
            state
          )} Call Girls: Book 24x7 Call Girls & Escort Services At 247torax`;
          resultData["descriptionTag"] = `Explore premium ${
            state ? capitalize(state) : "India"
          } call girl and escort services in ${
            state ? capitalize(state) : "India"
          }. Find beautiful, discreet Best call girls in ${
            state ? capitalize(state) : "India"
          } for a luxurious and unforgettable experience.`;
          resultData["keywordTag"] = `Call girl ${capitalize(
            state
          )}, ${capitalize(
            state
          )} call girl service, Escort service ${capitalize(state)}`;
        }
        const stateData = StateWithCity["alls"].filter(
          (item) => item.code === states.toLowerCase()
        );

        const adsStateData = adsArea
          .filter((item) => item.state) // Filter out any items without an area property
          .flatMap((item) => item.state.split(",")) // Split each area string by commas and flatten the resulting arrays
          .map((state) => state.trim()) // Trim whitespace from each area string
          .map(
            (state) =>
              state.charAt(0).toUpperCase() + state.slice(1).toLowerCase()
          ); // Capitalize the first letter of each area

        const uniqueAdsStateData = [...new Set(adsStateData)];
        if (uniqueAdsStateData.length || stateData.length) {
          const adsCity = await TableSchema.getAll(
            {
              attributes: ["city"],
              where: {
                state: stateData.length
                  ? stateData[0].region
                  : uniqueAdsStateData[0],
                city: { [Op.ne]: state },
              },
              order: literal("RAND()"), // Add this line to order randomly
              limit: 20, // Limit to 10 results
            },
            Ads
          );
          const adsCityData = adsCity
            .filter((item) => item.city) // Filter out any items without an area property
            .flatMap((item) => item.city.split(",")) // Split each area string by commas and flatten the resulting arrays
            .map((city) => city.trim()) // Trim whitespace from each area string
            .map(
              (city) =>
                city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()
            ); // Capitalize the first letter of each area

          const uniqueAdsCityData = [...new Set(adsCityData)];
          resultData["city"] = uniqueAdsCityData;
        }

        resultData["state"] = stateData.length
          ? stateData[0].region
          : uniqueAdsStateData[0];
      } else {
        resultData[
          "h1Tag"
        ] = `List of Call Girls in India | Verified with Number & Photo`;
        resultData[
          "small_description"
        ] = `Life has many aspects to enjoy but one of the best you can get out of the Call Girl in ${
          state ? capitalize(state) : "India"
        } and nearby areas. Considering your interest which brings you here, is what we have for you. Find a unique and gorgeous escort girl with whom you can spend some quality time form the below adverts`;
        resultData["escort_description"] =
          "You will find only High Profile and Luxury models at our escort service on 247torax website. 247torax Escorts have more than 100+ Independent Call Girls working with their freedom with us. In simple words, our escort partner is offering High-Class Call Girls service at minimum rates.";
        resultData["male_escort_description"] =
          "247torax is your trusted Male Escort ( Playboy) service provider, dedicated to delivering excellence. We take pride in our commitment to reliability, efficiency, and customer satisfaction, ensuring that you receive top-notch service whenever you need it.";
        resultData["massage_description"] =
          "Appease in relaxation with 247torax body massage services. Whether it`s a long day or a restless night, our skilled therapists are here to soothe your stress away. Enjoy a rejuvenating experience at any hour, ensuring your well-being is our top priority.";
        resultData["titleTag"] = `${capitalize(
          state
        )} Call Girls: Book 24x7 Call Girls & Escort Services At 247torax`;
        resultData["descriptionTag"] = `Explore premium ${
          state ? capitalize(state) : "India"
        } call girl and escort services in ${
          state ? capitalize(state) : "India"
        }. Find beautiful, discreet Best call girls in ${
          state ? capitalize(state) : "India"
        } for a luxurious and unforgettable experience.`;
        resultData[
          "keywordTag"
        ] = `Call girl India, India call girl service, Escort service India`;
      }
      var sort = [["event_date", "DESC"]];
      var filter = [];
      let latestBlogs = await TableSchema.getAll(
        { where: filter, order: sort, limit: 3 },
        Blogs
      );
      resultData["latestBlogs"] = latestBlogs;
      return res.success(resultData, req.__("", "SEARCH_DATA"));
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
      const { slug } = params;

      let filter = { adsNo: slug };
      let getData = await TableSchema.get(
        { where: filter, include: { model: AdsImages } },
        Ads
      );
      if (!getData) {
        return res.warn({}, req.__("", "ADS_NOT_FOUND"));
      }
      var filterData = [
        { status: "publish" },
        { id: { [Op.notIn]: [getData.id] } },
        {
          city: getData.city,
        },
      ];
      const rawAdsData = await TableSchema.getAll(
        {
          where: filterData,
          include: [{ model: AdsImages, as: "ads_images" }],
          limit: 4,
        },
        Ads
      );
      const result = {};
      result["details"] = getData;
      result["ads"] = rawAdsData;

      return res.success(result, req.__("", "ADS_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  getTopups = async (req, res) => {
    try {
      let getData = await TableSchema.getAll(
        { where: { status: "1" } },
        Topups
      );
      if (!getData) {
        return res.warn({}, req.__("", "TOPUPS_NOT_FOUND"));
      }
      let getTimings = await TableSchema.getAll({}, Timings);

      return res.success(
        { topups: getData, timeArray: getTimings },
        req.__("", "TOPUPS_DETAILS")
      );
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  AddContactUs = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const { name, email, subject, message } = params;
      const createPayload = {
        name: name,
        email: email,
        subject: subject,
        message: message,
      };
      let create = await TableSchema.create(createPayload, ContactUs);
      if (create) {
        sendMail("contact-us", "New Contact Us Query", "247torax@gmail.com", {
          name: `Admin`,
          data: { ...createPayload },
        });
        return res.success(create, req.__("", "SENT_ADMIN"));
      } else {
        return res.warn({}, req.__("", "CREATE_CONTACT_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  docUpload = async (req, res) => {
    try {
      let image = "";
      if (req.files) {
        if (req.files.image) {
          image = req.files.image[0].filename;
        }
      }

      return res.success(image, req.__("USER_DOCS_UPLOAD"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  getHome = async (req, res) => {
    try {
      const currentDate = moment().tz("Asia/Calcutta").format("yyyy-MM-DD");
      const adPostData = await TableSchema.getAll(
        {
          attributes: ["adId"],
          where: {
            paidStatus: "1",
            [Op.and]: [
              sequelize.where(
                sequelize.fn("DATE", sequelize.col("startDateTIme")),
                "<=",
                currentDate // Replace with the specific date you want to match
              ),
              sequelize.where(
                sequelize.fn("DATE", sequelize.col("endDateTIme")),
                ">=",
                currentDate // Replace with the specific date you want to match
              ),
            ],
          },
          group: ["adId"],
        },
        AdsPosts
      );
      const adIds = adPostData
        .filter((item) => item.adId)
        .map((item) => item.adId);

      var filterData = [{ status: "publish" }, { is_top_rated: "1" }];
      if (adIds.length) {
        filterData.push({ id: { [Op.in]: adIds } });
      }
      const result = await TableSchema.getAll(
        {
          where: filterData,
          include: [{ model: AdsImages, as: "ads_images" }],
          order: literal("RAND()"), // Add this line to order randomly
          limit: 8, // Limit to 10 results
        },
        Ads
      );
      return res.success(result, req.__("", "SENT_ADMIN"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  stateCitySyn = async (req, res) => {
    try {
      let getAds = await TableSchema.getAll(
        {
          where: {
            state: {
              [Op.eq]: sequelize.col("city"),
            },
          },
        },
        Ads
      );

      for (var ads of getAds) {
        const stateData = StateWithCity["alls"].filter(
          (item) => item.code === ads.city
        );
        if (stateData.length) {
          const updatePayload = {
            state: stateData[0].region,
          };
          await TableSchema.update(
            updatePayload,
            {
              where: { id: ads.id },
            },
            Ads
          );
        }
      }
      return res.success([], req.__("USER_DOCS_UPLOAD"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new HomeController();
