var _ = require("lodash");
//Model
const db = require("../../../lib/models");
const Cities = require("../../../lib/models").cities;
// Model Schema Function
const TableSchema = require("../../services");
const Op = db.Sequelize.Op;
const {
  getPagination,
  getPaginationData,
  sortByOrder,
  slugify,
} = require("../../utils/common");

class cityController {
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
          [Op.or]: [{ name: { [Op.like]: "%" + searchKeyword + "%" } }],
        };
        filter.push(searchBy);
      }
      let result = await TableSchema.findAndCountAll(
        { where: filter, order: sort, limit: limit, offset: offset },
        Cities
      );
      const resultData = await getPaginationData(result, page, limit);
      return res.success(resultData, req.__("", "LIST_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  add = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const {
        name,
        description,
        second_description,
        h1Tag,
        small_description,
        escort_description,
        male_escort_description,
        massage_description,
        titleTag,
        descriptionTag,
        keywordTag,
      } = params;

      const createPayload = {
        name: name,
        slug: slugify(name),
        descriptions: description,
        h1Tag: h1Tag,
        second_description: second_description,
        small_description: small_description,
        escort_description: escort_description,
        male_escort_description: male_escort_description,
        massage_description: massage_description,
        titleTag: titleTag,
        descriptionTag: descriptionTag,
        keywordTag: keywordTag,
      };
      let create = await TableSchema.create(createPayload, Cities);
      if (create) {
        return res.success(create, req.__("", "CREATE_CITY"));
      } else {
        return res.warn({}, req.__("", "CREATE_CITY_ERROR"));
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
      let getData = await TableSchema.get({ where: { id: id } }, Cities);
      if (!getData) {
        return res.warn({}, req.__("", "CITY_NOT_FOUND"));
      }

      return res.success(getData, req.__("", "CITY_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  update = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const {
        id,
        name,
        description,
        second_description,
        h1Tag,
        small_description,
        escort_description,
        male_escort_description,
        massage_description,
        titleTag,
        descriptionTag,
        keywordTag,
      } = params;
      let getData = await TableSchema.get({ where: { id: id } }, Cities);
      if (!getData) {
        return res.warn({}, req.__("", "CITY_NOT_FOUND"));
      }
      const updatePayload = {
        name: name,
        slug: slugify(name),
        descriptions: description,
        h1Tag: h1Tag,
        second_description: second_description,
        small_description: small_description,
        escort_description: escort_description,
        male_escort_description: male_escort_description,
        massage_description: massage_description,
        titleTag: titleTag,
        descriptionTag: descriptionTag,
        keywordTag: keywordTag,
      };
      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: id },
        },
        Cities
      );
      if (update) {
        return res.success({}, req.__("", "UPDATE_CITY"));
      } else {
        return res.warn({}, req.__("", "UPDATE_CITY_ERROR"));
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
      let getData = await TableSchema.get({ where: { id: id } }, Cities);
      if (!getData) {
        return res.warn({}, req.__("", "CITY_NOT_FOUND"));
      }
      await TableSchema.update(
        { status: "2" },
        {
          where: { id: id },
        },
        Cities
      );
      return res.success({}, req.__("", "DELETE_CITY"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new cityController();
