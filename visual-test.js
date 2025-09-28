const { newBuild } = require("micooc");

async function test() {
  const host = "https://micoo.internal.uat.bgl360.com.au/engine/";
  const apiKey = "AK170829e481c28a3ae4";
  const pid = "PID8b7721f9360640a6bc841db71624c906";
  const buildVersion = process.env.BUILD_NUMBER
    ? process.env.BUILD_NUMBER
    : "missing versioning";
  const screenshotDirectory = "./micoo-screenshots";

  await newBuild(host, apiKey, pid, buildVersion, screenshotDirectory);
}

test();