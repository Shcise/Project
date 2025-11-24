/*const express = require("express");
const {
  summaryController,
  paragraphController,
  chatbotController,
  jsconverterController,
  scifiImageController,
} = require("../controllers/openaiController");

const router = express.Router();

//route
router.post("/summary", summaryController);
router.post("/paragraph", paragraphController);
router.post("/chatbot", chatbotController);
router.post("/js-converter", jsconverterController);
router.post("/scifi-image", scifiImageController);

module.exports = router;
*/

// server/routes/openaiRoutes.js
const express = require("express");
const router = express.Router();
const { chatWithOpenAI } = require("../controllers/openaiController");

router.post("/chat", chatWithOpenAI);

module.exports = router;
