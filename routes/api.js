"use strict";

const expect = require("chai").expect;
const ConvertHandler = require("../controllers/convertHandler.js");

module.exports = function (app) {
  let convertHandler = new ConvertHandler();

  app.get("/api/convert", (req, res) => {
    const input = req.query.input;
    const initNum = convertHandler.getNum(input);
    const initUnit = convertHandler.getUnit(input);

    // Trường hợp lỗi cả số và đơn vị
    if (initNum === "invalid number" && initUnit === "invalid unit") {
      return res.status(200).send("invalid number and unit");
    }

    // Trường hợp lỗi số
    if (initNum === "invalid number") {
      return res.status(200).send("invalid number");
    }

    // Trường hợp lỗi đơn vị
    if (initUnit === "invalid unit") {
      return res.status(200).send("invalid unit");
    }

    const returnNum = convertHandler.convert(initNum, initUnit);
    const returnUnit = convertHandler.getReturnUnit(initUnit);
    const string = convertHandler.getString(
      initNum,
      initUnit,
      returnNum,
      returnUnit
    );

    res.json({
      initNum,
      initUnit,
      returnNum,
      returnUnit,
      string,
    });
  });
};
