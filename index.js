// index.js
import "config";
import { bootstrap } from "./src/app.controller.js";

const app = bootstrap();


const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
