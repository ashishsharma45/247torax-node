var _ = require("lodash");
//Model
const db = require("../../../lib/models");
const Credits = require("../../../lib/models").credits;
// Model Schema Function
const TableSchema = require("../../services");
const Op = db.Sequelize.Op;

const {
  getPagination,
  getPaginationData,
  sortByOrder,
} = require("../../utils/common");

class CreditsController {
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
            { current_credits: { [Op.like]: "%" + searchKeyword + "%" } },
            { free_credits: { [Op.like]: "%" + searchKeyword + "%" } },
            { price: { [Op.like]: "%" + searchKeyword + "%" } },
            { discount_price: { [Op.like]: "%" + searchKeyword + "%" } },
          ],
        };
        filter.push(searchBy);
      }
      let result = await TableSchema.findAndCountAll(
        { where: filter, order: sort, limit: limit, offset: offset },
        Credits
      );
      const resultData = await getPaginationData(result, page, limit);
      return res.success(resultData,req.__("","LIST_SUCCESS"));
    } catch (error) {
      return res.serverError({},req.__("","SERVER_ERROR"), error);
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
        current_credits,
        free_credits,
        price,
        discount_price,
        status,
      } = params;
      const total_credits = parseInt(current_credits) + parseInt(free_credits);
      const discount_amount = parseFloat(price) - parseFloat(discount_price);
      const discount_percent = Math.round((discount_amount / price) * 100)
      const createPayload = {
        total_credits:total_credits,
        current_credits:current_credits,
        free_credits:free_credits,
        price:price,
        discount_price:discount_price,
        discount_percent:discount_percent,
        status:status === 'on' ? '1' : '0'
      };
      let create = await TableSchema.create(createPayload, Credits);
      if (create) {
        return res.success(create,req.__("","CREATE_CREDITS"));
      } else {
        return res.warn({},req.__("","CREATE_CREDITS_ERROR"));
      }
    } catch (error) {
      return res.serverError({},req.__("","SERVER_ERROR"), error);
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
      let getData = await TableSchema.get({ where: { id: id } }, Credits);
      if (!getData) {
        return res.warn({},req.__("","CREDITS_NOT_FOUND"));
      }

      return res.success(getData,req.__("","CREDITS_DETAILS"));
    } catch (error) {
      return res.serverError({},req.__("","SERVER_ERROR"), error);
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
        current_credits,
        free_credits,
        price,
        discount_price,
        status,
      } = params;
      let getData = await TableSchema.get({ where: { id: id } }, Credits);
      if (!getData) {
        return res.warn({},req.__("","CREDITS_NOT_FOUND"));
      }
      const total_credits = parseInt(current_credits) + parseInt(free_credits);
      const discount_amount = parseFloat(price) - parseFloat(discount_price);
      const discount_percent = Math.round((discount_amount / price) * 100)
      const updatePayload = {
        total_credits:total_credits,
        current_credits:current_credits,
        free_credits:free_credits,
        price:price,
        discount_price:discount_price,
        discount_percent:discount_percent,
        status:status === 'on' ? '1' : '0'
      };
      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: id },
        },
        Credits
      );
      if (update) {
        return res.success({},req.__("","UPDATE_CREDITS"));
      } else {
        return res.warn({},req.__("","UPDATE_CREDITS_ERROR"));
      }
    } catch (error) {
      return res.serverError({},req.__("","SERVER_ERROR"), error);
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
      let getData = await TableSchema.get({ where: { id: id } }, Credits);
      if (!getData) {
        return res.warn({},req.__("","CREDITS_NOT_FOUND"));
      }
      await TableSchema.update(
        { status: "2" },
        {
          where: { id: id },
        },
        Credits
      );
      return res.success({},req.__("","DELETE_CREDITS"));
    } catch (error) {
      return res.serverError({},req.__("","SERVER_ERROR"), error);
    }
  };
}

module.exports = new CreditsController();
