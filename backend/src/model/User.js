const Mongoose = require("mongoose");

const UserSchema = new Mongoose.Schema({
    // ✅ Remove `required: true`, add `sparse: true` for unique fields
    // sparse: allows multiple docs with undefined/null for that field
    email:    { type: String, trim: true, lowercase: true },
    username: { type: String, trim: true },
    password: { type: String, trim: true }, // saved as-is 🔐 (demo only)
    phone:    { type: String, trim: true },
}, { timestamps: true });

// Optional: compound index (not required for this flow)
UserSchema.index({ email: 1, username: 1, phone: 1 });

module.exports = Mongoose.model("User", UserSchema);