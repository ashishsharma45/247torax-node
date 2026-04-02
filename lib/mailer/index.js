const Email = require("email-templates");
const path = require("path");
const logger = require("../../src/utils/logger");

if (["smtp"].indexOf(process.env.MAIL_SERVICE) === -1) {
  throw new Error("Allowed mail service values are: 'smtp', 'sendgrid'");
}

const mailer = require(`./services/${process.env.MAIL_SERVICE}`);

const templateRenderer = new Email({
  views: {
    root: path.join(__dirname, "templates"),
    options: {
      extension: "ejs",
    },
  },
});

const sendMail = async (
  template,
  subject,
  email,
  emailData,
  from = process.env.FROM_MAIL,
  type
) => {
  try {
    //return "sent";
    const locals = { custom: emailData };
    locals.site_title = process.env.SITE_TITLE || "";
    locals.email_logo = process.env.LOGO_PATH || "";
    locals.image_path = process.env.OTHER_IMAGE_PATH || "";
    locals.front_base_url = process.env.FRONTEND || "";
    let date = new Date();
    locals.current_year = date.getFullYear();
    const renderedTemplate = await templateRenderer.render(template, locals);
    if (type && type == "attachment") {
      type = "attachment";
    } else {
      type = "simple";
    }
    return mailer(email, from, subject, renderedTemplate, type);
  } catch (error) {
    logger.error(`${500} - [ 'Mail' ] - [ Mail Error ] - ${error}`);
    return error;
  }
};

module.exports = { sendMail };
