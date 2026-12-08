import app from "./app/app.js";
import { connectDB } from "./config/db.config.js";

await connectDB();

app.listen(3000, () => {
    console.log('server running on 3000')
});
