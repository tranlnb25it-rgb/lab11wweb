// Bai 5 - Buoc 3: tao du lieu
const mongoose = require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/dbmogonodjs');

const userSchema = new mongoose.Schema({
    name: String,
    age: Number
})

// tao model
const user = mongoose.model('user', userSchema)

const createUser = async () => {
    try {
        await user.create([
            { name: "le", age: 41 },
            { name: "the", age: 22 }
        ]);
        console.log("Da tao 2 user");
    } catch (err) {
        console.log(err);
    } finally {
        mongoose.disconnect();
    }
}
createUser();
