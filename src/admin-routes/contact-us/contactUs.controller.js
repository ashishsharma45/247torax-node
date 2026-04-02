var _ = require("lodash");
//Model
const db = require("../../../lib/models");
const ContactUs = require("../../../lib/models").contact_us;
// Model Schema Function
const TableSchema = require("../../services");
const Op = db.Sequelize.Op;
const {
  getPagination,
  getPaginationData,
  sortByOrder,
} = require("../../utils/common");

class ContactUsController {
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
            { name: { [Op.like]: "%" + searchKeyword + "%" } },
            { email: { [Op.like]: "%" + searchKeyword + "%" } },
            { subject: { [Op.like]: "%" + searchKeyword + "%" } },
          ],
        };
        filter.push(searchBy);
      }
      let result = await TableSchema.findAndCountAll(
        { where: filter, order: sort, limit: limit, offset: offset },
        ContactUs
      );
      const resultData = await getPaginationData(result, page, limit);
      return res.success(resultData, req.__("", "LIST_SUCCESS"));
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
      let getData = await TableSchema.get({ where: { id: id } }, ContactUs);
      if (!getData) {
        return res.warn({}, req.__("", "REQUEST_NOT_FOUND"));
      }

      return res.success(getData, req.__("", "REQUEST_DETAILS"));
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
      console.log(id);
      let getData = await TableSchema.get({ where: { id: id } }, ContactUs);
      if (!getData) {
        return res.warn({}, req.__("", "REQUEST_NOT_FOUND"));
      }
      await TableSchema.update(
        { status: "2" },
        {
          where: { id: id },
        },
        ContactUs
      );
      return res.success({}, req.__("", "DELETE_REQUEST"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new ContactUsController();
