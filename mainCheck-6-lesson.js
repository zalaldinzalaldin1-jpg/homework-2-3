import { objectToArray, arrayToObject, stringToBoolean } from './converters/index.js';
const [,, type, rawData] = process.argv;

if (!type || !rawData) {
  console.error(`   node main.mjs Object '{"name":"Vali"}'`);
  console.error(`   node main.mjs Array '[["name", "Vali"]]'`);
  console.error(`   node main.mjs String "true"`);
  console.error(`   node main.mjs Boolean "1"`);
  process.exit(1);
}

let parsedData;

try {
  switch (type) {
    case "Object":
      parsedData = JSON.parse(rawData);
      console.log(objectToArray(parsedData));
      break;

    case "Array":
      parsedData = JSON.parse(rawData);
      console.log(arrayToObject(parsedData));
      break;

    case "String":
    case "Boolean":
      console.log(stringToBoolean(rawData));
      break;

    default:
      console.error("ERROR: hatolik iltimos malumot kiriting");
  }
} catch (err) {
  console.error("ERROR", err.message);
}
