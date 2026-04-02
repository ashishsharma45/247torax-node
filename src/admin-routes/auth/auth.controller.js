var _ = require("lodash");
//Model
const Users = require("../../../lib/models").users;
// Model Schema Function
const TableSchema = require("../../services");
const {
  signToken,
  verifyPassword,
  hashPassword,
} = require("../../utils/authentication");
const { generateRandomString } = require("../../utils/common");

class AuthController {
  login = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { email, password } = params;

      let user = await TableSchema.get({ where: { email: email } }, Users);
      if (!user) {
        return res.serverError({}, req.__("", "NOT_FOUND"));
      }
      const checkPassword = await verifyPassword(password, user.password);
      if (!checkPassword) {
        return res.serverError({}, req.__("", "PASSWORD_INCORRECT"));
      }
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile_number: user.mobile_number,
        status: user.status,
        email_verified: user.email_verified,
        token: user.token,
        role_id: user.role_id,
      };
      let token = signToken(userData);
      if (token) {
        // await TableSchema.update(
        //   {
        //     token: token,
        //   },
        //   { where: { id: user.id } },
        //   Users
        // );
        const userData = await TableSchema.get(
          {
            attributes: Users.selectFields(),
            where: { id: user.id },
          },
          Users
        );
        return res.success(userData, req.__("", "LOGIN_SUCCESS"));
      } else {
        return res.serverError({}, req.__("", "USER_NOT_FOUND"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  forgotPassword = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { email } = params;
      const token = generateRandomString();
      const newUrl =
        process.env.FRONTEND + "/reset-password?" + "token=" + token;
      let user = await TableSchema.get({ where: { email: email } }, Users);
      if (!user) {
        return res.serverError({}, req.__("", "USER_NOT_FOUND"));
      }
      await TableSchema.update(
        {
          reset_password_token: token,
        },
        { where: { id: user.id } },
        Users
      );
      return res.success({ url: newUrl }, req.__("", "EMAIL_SENT_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  resetPassword = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { password, token } = params;
      let user = await TableSchema.get(
        { where: { reset_password_token: token } },
        Users
      );
      if (!user) {
        return res.serverError({}, req.__("", "INVAILD_TOKEN"));
      }
      const requestData = {
        password: await hashPassword(password),
        reset_password_token: null,
      };
      await TableSchema.update(requestData, { where: { id: user.id } }, Users);
      return res.success({}, req.__("", "PASSWORD_RESET_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  getUserDetails = async (req, res) => {
    try {
      return res.success(req.user, req.__("", "USER_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  updateUserDetails = async (req, res) => {
    try {
      if (req.files) {
        if (req.files.profile_picture) {
          req.body.profile_picture = req.files.profile_picture[0].filename;
        }
      }
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const { name, phone, email, profile_picture } = params;

      console.log(req.body);
      const updatePayload = {};
      if (name) updatePayload["name"] = name;
      if (email) updatePayload["email"] = email;
      if (phone) updatePayload["mobile_number"] = phone;
      if (profile_picture) updatePayload["image"] = profile_picture;

      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: req.user.id },
        },
        Users
      );
      if (update) {
        const userData = await TableSchema.get(
          {
            attributes: Users.selectFields(),
            where: { id: req.user.id },
          },
          Users
        );
        return res.success(userData, req.__("", "UPDATE_USER_DETAILS"));
      } else {
        return res.warn({}, req.__("", "UPDATE_USER_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  changePassword = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { password, oldPassword } = params;
      let user = await TableSchema.get({ where: { id: req.user.id } }, Users);
      if (!user) {
        return res.serverError({}, req.__("", "USER_NOT_FOUND"));
      }
      const hash = await hashPassword(password.toString());
      const checkPassword = await verifyPassword(password, user.password);
      if (checkPassword) {
        return res.serverError({}, req.__("", "OLD_PASSWORD_DONOT_SAME"));
      }
      const updatePayload = {
        password: hash,
      };
      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: req.user.id },
        },
        Users
      );
      if (update) {
        return res.success({}, req.__("", "CHANGE_PASSWORD_SUCCESS"));
      } else {
        return res.warn({}, req.__("", "UPDATE_USER_ERROR"));
      }
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  logout = async (req, res) => {
    try {
      await TableSchema.update(
        {
          token: "",
        },
        { where: { id: req.user.id } },
        Users
      );
      return res.success({}, req.__("", "LOGOUT"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
}

module.exports = new AuthController();
