const chai = require("chai");
let assert = chai.assert;
const ConvertHandler = require("../controllers/convertHandler.js");

let convertHandler = new ConvertHandler();

suite("Unit Tests", function () {
  // 1
  test("convertHandler should correctly read a whole number input.", function (done) {
    const input = "32L";
    assert.strictEqual(convertHandler.getNum(input), 32);
    done();
  });
  // 2
  test("convertHandler should correctly read a decimal number input.", function (done) {
    const input = "3.2mi";
    assert.strictEqual(convertHandler.getNum(input), 3.2);
    done();
  });
  // 3
  test('convertHandler should correctly read a fractional input.', function(done) {
    const input = '1/2km';
    assert.strictEqual(convertHandler.getNum(input), 0.5);
    done();
  });

  // 4
  test('convertHandler should correctly read a fractional input with a decimal.', function(done) {
    const input = '5.4/3lbs';
    assert.approximately(convertHandler.getNum(input), 1.8, 0.1);
    done();
  });

  // 5
  test('convertHandler should correctly return an error on a double-fraction (i.e. 3/2/3).', function(done) {
    const input = '3/2/3kg';
    assert.strictEqual(convertHandler.getNum(input), 'invalid number');
    done();
  });

  // 6
  test('convertHandler should correctly default to a numerical input of 1 when no numerical input is provided.', function(done) {
    const input = 'kg';
    assert.strictEqual(convertHandler.getNum(input), 1);
    done();
  });

  // 7
  test('convertHandler should correctly read each valid input unit.', function(done) {
    const units = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    units.forEach(u => {
      assert.strictEqual(convertHandler.getUnit(`3${u}`), u);
    });
    done();
  });

  // 8
  test('convertHandler should correctly return an error for an invalid input unit.', function(done) {
    const input = '32g';
    assert.strictEqual(convertHandler.getUnit(input), 'invalid unit');
    done();
  });

  // 9
  test('convertHandler should return the correct return unit for each valid input unit.', function(done) {
    const input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    const expected = ['L', 'gal', 'km', 'mi', 'kg', 'lbs'];
    input.forEach((unit, i) => {
      assert.strictEqual(convertHandler.getReturnUnit(unit), expected[i]);
    });
    done();
  });

  // 10
  test('convertHandler should correctly return the spelled-out string unit for each valid input unit.', function(done) {
    const input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    const expected = ['gallons', 'liters', 'miles', 'kilometers', 'pounds', 'kilograms'];
    input.forEach((unit, i) => {
      assert.strictEqual(convertHandler.spellOutUnit(unit), expected[i]);
    });
    done();
  });

  // 11
  test('convertHandler should correctly convert gal to L.', function(done) {
    assert.approximately(convertHandler.convert(1, 'gal'), 3.78541, 0.1);
    done();
  });

  // 12
  test('convertHandler should correctly convert L to gal.', function(done) {
    assert.approximately(convertHandler.convert(1, 'L'), 0.26417, 0.1);
    done();
  });

  // 13
  test('convertHandler should correctly convert mi to km.', function(done) {
    assert.approximately(convertHandler.convert(1, 'mi'), 1.60934, 0.1);
    done();
  });

  // 14
  test('convertHandler should correctly convert km to mi.', function(done) {
    assert.approximately(convertHandler.convert(1, 'km'), 0.62137, 0.1);
    done();
  });

  // 15
  test('convertHandler should correctly convert lbs to kg.', function(done) {
    assert.approximately(convertHandler.convert(1, 'lbs'), 0.45359, 0.1);
    done();
  });

  // 16
  test('convertHandler should correctly convert kg to lbs.', function(done) {
    assert.approximately(convertHandler.convert(1, 'kg'), 2.20462, 0.1);
    done();
  });
});
