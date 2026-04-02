var _ = require("lodash");
const Razorpay = require('razorpay');
const crypto = require('crypto');
//Model
const db = require("../../../lib/models");
const Credits = require("../../../lib/models").credits;
const Transactions = require("../../../lib/models").transactions;
const PointHistory = require("../../../lib/models").point_history;
const Users = require("../../../lib/models").users;
const Op = db.Sequelize.Op;
const {
  getPagination,
  getPaginationData,
  sortByOrder,
} = require("../../utils/common");
// Model Schema Function
const TableSchema = require("../../services");

class CreditsController {
  get = async (req, res) => {
    try {
      let whereCondition = { status: "1" };
     
      let getListData = await TableSchema.getAll(
        {
          where: whereCondition,
        },
        Credits
      );

      let getPurchaseHistory = await TableSchema.getAll(
        {
          where: {type:'1'},
        },
        Transactions
      );
     
      return res.success(
        {
          credits: getListData,
          history: getPurchaseHistory,
          currentPoints: req.user.points,
          usedCredits: 0,
          totalCredits:req.user.points - 0,
        },
        req.__("GET_LIST_FOUND")
      );
    } catch (error) {
      return res.serverError({}, req.__("","SERVER_ERROR"), error);
    }
  };
  creditsPurchase= async (req, res) => {
    try {
      const params = _.extend(
        req.query || {},
        req.params || {},
        req.body || {}
      );

      const {
        creditId,
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature,
        receipt,
      } = params;
      let getData = await TableSchema.get({ where: { id:creditId,status: '1' } }, Credits);
      if(creditId && razorpay_payment_id && razorpay_order_id && razorpay_signature){
         
        await TableSchema.create({
          creditId:creditId,
          userId:req.user.id,
          type:'1',
          amount:getData.discount_price,
          points:getData.total_credits,
          razorpay_payment_id: razorpay_payment_id,
          razorpay_order_id: razorpay_order_id,
          razorpay_signature: razorpay_signature,
          receiptId:receipt,
          payment_status:'unpaid',
        }, Transactions);  
      } 
      await TableSchema.create({
        userId:req.user.id,
        points:getData.total_credits,
        type:'cr',
      }, PointHistory); 
      
      await TableSchema.update(
        {
          points: parseInt(req.user.points) + parseInt(getData.total_credits)
        },
        {
          where: { id: req.user.id },
        },
        Users
      );
      
      return res.success({},req.__("","CREDITS_PURCHASED"));

    }catch (error) {
      return res.serverError({}, req.__("","SERVER_ERROR"), error);
    }
  }
}

module.exports = new CreditsController();
