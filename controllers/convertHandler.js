function ConvertHandler() {
  this.getNum = function (input) {
    let result;
    // lấy phần số trước chữ cái
    const match = input.match(/^[^a-zA-Z]+/);
    if (!match) return 1; // mặc định là 1 nếu không có số
    const numStr = match[0];

    // kiểm tra double fraction
    const parts = numStr.split("/");
    if (parts.length > 2) return "invalid number";

    // nếu chỉ có 1 phần (ko phải fraction)
    if (parts.length === 1) {
      result = parseFloat(parts[0]);
    } else {
      const numerator = parseFloat(parts[0]);
      const denominator = parseFloat(parts[1]);
      if (isNaN(numerator) || isNaN(denominator)) return "invalid number";
      result = numerator / denominator;
    }

    if (isNaN(result)) return "invalid number";
    return result;
  };

  this.getUnit = function (input) {
    let result;
    const match = input.match(/[a-zA-Z]+$/);
    if (!match) return "invalid unit";
    const unit = match[0].toLowerCase();

    const validUnits = ["gal", "l", "mi", "km", "lbs", "kg"];
    if (!validUnits.includes(unit)) return "invalid unit";

    result = unit === "l" ? "L" : unit;
    return result;
  };

  this.getReturnUnit = function (initUnit) {
    let result;
    const unitMap = {
      gal: "L",
      L: "gal",
      mi: "km",
      km: "mi",
      lbs: "kg",
      kg: "lbs",
    };
    result = unitMap[initUnit];
    return result;
  };

  this.spellOutUnit = function (unit) {
    let result;
    const words = {
      gal: "gallons",
      L: "liters",
      mi: "miles",
      km: "kilometers",
      lbs: "pounds",
      kg: "kilograms",
    };
    result = words[unit];
    return result;
  };

  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;
    switch (initUnit) {
      case "gal":
        result = initNum * galToL;
        break;
      case "L":
        result = initNum / galToL;
        break;
      case "mi":
        result = initNum * miToKm;
        break;
      case "km":
        result = initNum / miToKm;
        break;
      case "lbs":
        result = initNum * lbsToKg;
        break;
      case "kg":
        result = initNum / lbsToKg;
        break;
      default:
        return "invalid unit";
    }

    result = parseFloat(result.toFixed(5));
    return result;
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    let result;
    const initUnitSpelled = this.spellOutUnit(initUnit);
    const returnUnitSpelled = this.spellOutUnit(returnUnit);
    result = `${initNum} ${initUnitSpelled} converts to ${returnNum} ${returnUnitSpelled}`;
    return result;
  };
}

module.exports = ConvertHandler;
