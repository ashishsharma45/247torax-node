var _ = require("lodash");
//Model
const Users = require("../../../lib/models").users;
// Model Schema Function
const TableSchema = require("../../services");
const { sendMail } = require("../../../lib/mailer/index");
const {
  signToken,
  verifyPassword,
  hashPassword,
} = require("../../utils/authentication");
const { generateRandomString } = require("../../utils/common");

class AuthController {
  register = async (req, res) => {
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
      const password = generateRandomString();
      const hash = await hashPassword(password);
      const token = generateRandomString();
      const newUrl = process.env.FRONTEND + "/set-password?" + "token=" + token;
      const { name, email, mobile_number } = params;
      let user = await TableSchema.get({ where: { email: email } }, Users);
      if (user) {
        return res.serverError({}, req.__("", "USER_ALREADY_EXISTS"));
      }
      const createPayload = {
        name: name,
        mobile_number: mobile_number,
        email: email,
        password: hash,
        reset_password_token: token,
        status: 1,
        role_id: 1,
      };
      let create = await TableSchema.create(createPayload, Users);
      if (create) {
        sendMail("welcome-email", "Verify your email", email, {
          name: `${name}`,
          password: `${password}`,
          email: `${email}`,
          mobile_number: `${mobile_number}`,
          url: newUrl,
        });
        return res.success(create, req.__("", "CREATE_USER"));
      } else {
        return res.warn({}, req.__("", "CREATE_USER_ERROR"));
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
      if (user.email_verified == null) {
        return res.serverError({}, req.__("", "USER_EMAIL_NOT_VERIFIED"));
      }
      await TableSchema.update(
        {
          reset_password_token: token,
        },
        { where: { id: user.id } },
        Users
      );
      sendMail("reset-email", "Reset your email", email, {
        name: `${user.name}`,
        email: `${user.email}`,
        mobile_number: `${user.mobile_number}`,
        url: newUrl,
      });
      return res.success({ url: newUrl }, req.__("", "EMAIL_SENT_SUCCESS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };
  setPassword = async (req, res) => {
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
        email_verified: "1",
        email_verified_at: new Date(),
        reset_password_token: null,
      };
      await TableSchema.update(requestData, { where: { id: user.id } }, Users);
      return res.success({}, req.__("", "PASSWORD_SET_SUCCESS"));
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
  login = async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );
      const { email, password } = params;

      let user = await TableSchema.get(
        { where: { email: email, role_id: 1 } },
        Users
      );
      if (!user) {
        return res.serverError({}, req.__("", "USER_NOT_FOUND"));
      }
      if (!user.email_verified) {
        return res.serverError({}, req.__("", "USER_EMAIL_NOT_VERIFY"));
      }
      const checkPassword = await verifyPassword(password, user.password);
      if (!checkPassword) {
        return res.serverError({}, req.__("", "USER_PASSWORD_INCORRECT"));
      }
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile_number: user.mobile_number,
        status: user.status,
      };
      let token = signToken(userData);
      if (token) {
        await TableSchema.update(
          {
            token: token,
          },
          { where: { id: user.id } },
          Users
        );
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

  getUserDetails = async (req, res) => {
    try {
      return res.success(req.user, req.__("", "USER_DETAILS"));
    } catch (error) {
      return res.serverError({}, req.__("", "SERVER_ERROR"), error);
    }
  };

  updateUser = async (req, res) => {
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
      const { name, email, mobile_number, image } = params;
      const updatePayload = {
        name: name,
        mobile_number: mobile_number,
        email: email,
      };
      if (image) {
        updatePayload["image"] = image;
      }
      let update = await TableSchema.update(
        updatePayload,
        {
          where: { id: req.user.id },
        },
        Users
      );
      if (update) {
        let user = await TableSchema.get({ where: { id: req.user.id } }, Users);
        return res.success(user, req.__("", "UPDATE_USER"));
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
      console.log(req.body);
      const { password, oldPassword } = params;
      let user = await TableSchema.get({ where: { id: req.user.id } }, Users);
      if (!user) {
        return res.serverError({}, req.__("", "USER_NOT_FOUND"));
      }
      const hash = await hashPassword(password.toString());
      const checkPassword = await verifyPassword(oldPassword, user.password);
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
}

module.exports = new AuthController();
