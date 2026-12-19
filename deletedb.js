// Bai 5 - Buoc 6: xoa du lieu
const mongoose = require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/dbmogonodjs');

const userSchema = new mongoose.Schema({
    name: String,
    age: Number
})
const user = mongoose.model('user', userSchema)

const deleteUser = async () => {
    try {
        await user.deleteOne({ name: "le" });
        const userFind = await user.findOne({ name: "le" });
        console.log("Delete user: " + userFind);
    } catch (err) {
        console.log(err);
    } finally {
        mongoose.disconnect();
    }
}
deleteUser();
