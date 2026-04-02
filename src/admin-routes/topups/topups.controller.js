var _ = require("lodash");
var slug = require("slug");
//Model
const db = require("../../../lib/models");
const Topups = require("../../../lib/models").topups;
// Model Schema Function
const TableSchema = require("../../services");
const Op = db.Sequelize.Op;

const {
  getPagination,
  getPaginationData,
  sortByOrder,
} = require("../../utils/common");

class TopupsController {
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
      var filter = [{status:{[Op.not]: '2'}}];
      if (params?.keyword) {
        let searchKeyword = params.keyword;
        searchKeyword =
          searchKeyword.indexOf("+") === 0
            ? searchKeyword.replace("+", "")
            : searchKeyword;
        searchBy = {
          [Op.or]: [
            { name: { [Op.like]: "%" + searchKeyword + "%" } },
            { email: { [Op.like]: "%" + searchKeyword + "%" } },
            { mobile_number: { [Op.like]: "%" + searchKeyword + "%" } },
            { status: { [Op.like]: searchKeyword } },
          ],
        };
        filter.push(searchBy);
      }
      let result = await TableSchema.findAndCountAll(
        { where: filter, order: sort, limit: limit, offset: offset },
        Topups
      );
      const resultData = await getPaginationData(result, page, limit);
      return res.success(resultData, req.__("","LIST_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("","SERVER_ERROR"), error);
    }
  };

  add = async (req, res) => {
    try {
      if (req.files) {
        if (req.files.image) {
          req.body.image = req.files.image[0].filename;
        }
      }
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const {
        title,
        image,
        price,
        tops,
        days,
        discount_price,
        status,
        is_full
      } = params;
      const discount_amount = parseFloat(price) - parseFloat(discount_price);
      const discount_percent = Math.round((discount_amount / price) * 100)
      const createPayload = {
        title: title,
        image: image,
        price: price,
        discount_price:discount_price,
        tops:tops,
        days:days,
        discount_percent:discount_percent,
         status:status === 'on' ? '1' : '0',
         is_full:is_full === 'on' ? '1' : '0'
      };
      let create = await TableSchema.create(createPayload, Topups);
      if (create) {
        return res.success(create, req.__("","CREATE_TOPUPS"));
      } else {
        return res.warn({}, req.__("","CREATE_TOPUPS_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("","SERVER_ERROR"), error);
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
      let getData = await TableSchema.get({ where: { id: id } }, Topups);
      if (!getData) {
        return res.warn({}, req.__("","TOPUPS_NOT_FOUND"));
      }

      return res.success(getData, req.__("","TOPUPS_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("","SERVER_ERROR"), error);
    }
  };
  update = async (req, res) => {
    try {
      if (req.files) {
        if (req.files.image) {
          req.body.image = req.files.image[0].filename;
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
        image,
        price,
        tops,
        days,
        discount_price,
        status,
        is_full
      } = params;
      let getData = await TableSchema.get({ where: { id: id } }, Topups);
      if (!getData) {
        return res.warn({}, req.__("","TOPUPS_NOT_FOUND"));
      }
      const discount_amount = parseFloat(price) - parseFloat(discount_price);
      const discount_percent = Math.round((discount_amount / price) * 100)
      const updatePayload = {
        title: title,
        image: image,
        price: price,
        discount_price:discount_price,
        tops:tops,
        days:days,
        discount_percent:discount_percent,
         status:status === '1' ? '1' : '0',
         is_full:is_full === '1' ? '1' : '0'
      };
      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: id },
        },
        Topups
      );
      if (update) {
        return res.success({}, req.__("","UPDATE_TOPUPS"));
      } else {
        return res.warn({}, req.__("","UPDATE_TOPUPS_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("","SERVER_ERROR"), error);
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
      console.log(id);
      let getData = await TableSchema.get({ where: { id: id } }, Topups);
      if (!getData) {
        return res.warn({}, req.__("","TOPUPS_NOT_FOUND"));
      }
      await TableSchema.update(
        { status: "2" },
        {
          where: { id: id },
        },
        Topups
      );
      return res.success({}, req.__("","DELETE_TOPUPS"));
    } catch (error) {
      return res.serverError({}, req.__("","SERVER_ERROR"), error);
    }
  };
}

module.exports = new TopupsController();
