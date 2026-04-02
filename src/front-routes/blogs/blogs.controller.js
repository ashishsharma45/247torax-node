var _ = require("lodash");
//Model
const db = require("../../../lib/models");
const Blogs = require("../../../lib/models").blogs;
// Model Schema Function
const TableSchema = require("../../services");
const Op = db.Sequelize.Op;
const {
  getPagination,
  getPaginationData,
  sortByOrder,
  slugify,
} = require("../../utils/common");

class BlogsController {
  getList = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const page = params?.page ? params?.page : 1;
      var sort = [["event_date", "DESC"]];
      const size = params?.limit ? params?.limit : 5;
      const { limit, offset } = await getPagination(page, size);
      var filter = [];
      let result = await TableSchema.findAndCountAll(
        { where: filter, order: sort, limit: limit, offset: offset },
        Blogs
      );

      const resultData = await getPaginationData(result, page, limit);
      let latestBlogs = await TableSchema.getAll(
        { where: filter, order: sort, limit: 2 },
        Blogs
      );
      let data = {};

      data["latestBlog"] = latestBlogs;
      data["blog"] = resultData;

      return res.success(data, req.__("", "LIST_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  getLatestList = async (req, res) => {
    try {
      var sort = [["event_date", "DESC"]];
      var filter = [];
      let latestBlogs = await TableSchema.getAll(
        { where: filter, order: sort, limit: 3 },
        Blogs
      );

      return res.success(latestBlogs, req.__("", "LIST_SUCCESS"));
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
      const { slug } = params;
      var sort = [["createdAt", "DESC"]];
      let getData = await TableSchema.get({ where: { slug: slug } }, Blogs);
      if (!getData) {
        return res.warn({}, req.__("", "BLOGS_NOT_FOUND"));
      }
      let latestBlogs = await TableSchema.getAll(
        { where: [], order: sort, limit: 2 },
        Blogs
      );
      let data = {};
      data["blog"] = getData;
      data["latestBlog"] = latestBlogs;
      return res.success(data, req.__("", "BLOGS_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new BlogsController();
