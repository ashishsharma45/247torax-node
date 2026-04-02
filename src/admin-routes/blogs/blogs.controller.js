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
  checkUnique = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      let getData = await TableSchema.get(
        { where: { title: params.title } },
        Blogs
      );
      if (getData) {
        return res.success(false, req.__("", "BLOGS_ALREADY_ADDED"));
      } else {
        return res.success(true, req.__("", "BLOGS_NOT_FOUND"));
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
            { title: { [Op.like]: "%" + searchKeyword + "%" } },
            { status: { [Op.like]: searchKeyword } },
          ],
        };
        filter.push(searchBy);
      }
      let result = await TableSchema.findAndCountAll(
        { where: filter, order: sort, limit: limit, offset: offset },
        Blogs
      );
      const resultData = await getPaginationData(result, page, limit);
      return res.success(resultData, req.__("", "LIST_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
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
        category,
        title,
        short_description,
        long_description,
        event_date,
        author_name,
        meta_social_description,
        meta_description,
        meta_keyword,
        meta_title,
        image,
      } = params;
      const createPayload = {
        category: category,
        title: title,
        short_description: short_description,
        long_description: long_description,
        slug: slugify(title),
        event_date: event_date,
        author_name: author_name,
        meta_social_description:meta_social_description,
        meta_description:meta_description,
        meta_keyword:meta_keyword,
        meta_title:meta_title,
        
        image: image,
        status: 1,
      };
      let create = await TableSchema.create(createPayload, Blogs);
      if (create) {
        return res.success(create, req.__("", "CREATE_BLOGS"));
      } else {
        return res.warn({}, req.__("", "CREATE_BLOGS_ERROR"));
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
      let getData = await TableSchema.get({ where: { id: id } }, Blogs);
      if (!getData) {
        return res.warn({}, req.__("", "BLOGS_NOT_FOUND"));
      }

      return res.success(getData, req.__("", "BLOGS_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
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
        category,
        title,
        short_description,
        long_description,
        event_date,
        author_name,
        meta_social_description,
        meta_description,
        meta_keyword,
        meta_title,
        image,
      } = params;
      let getData = await TableSchema.get({ where: { id: id } }, Blogs);
      if (!getData) {
        return res.warn({}, req.__("", "BLOGS_NOT_FOUND"));
      }
      const updatePayload = {
        category: category,
        title: title,
        short_description: short_description,
        long_description: long_description,
        event_date: event_date,
        author_name: author_name,
        meta_social_description:meta_social_description,
        meta_description:meta_description,
        meta_keyword:meta_keyword,
        meta_title:meta_title,
        image: image,
      };
      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: id },
        },
        Blogs
      );
      if (update) {
        return res.success({}, req.__("", "UPDATE_BLOGS"));
      } else {
        return res.warn({}, req.__("", "UPDATE_BLOGS_ERROR"));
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
      let getData = await TableSchema.get({ where: { id: id } }, Blogs);
      if (!getData) {
        return res.warn({}, req.__("", "BLOGS_NOT_FOUND"));
      }
      await TableSchema.delete(
        {
          where: { id: id },
        },
        Blogs
      );
      return res.success({}, req.__("", "DELETE_BLOGS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new BlogsController();
