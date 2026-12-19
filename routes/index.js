var express = require('express');
var router = express.Router();

const mongoose = require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/dbmogonodjs');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
})
// tao model
const user = mongoose.model('user', userSchema)

/* ===== Bai 6: hien thi danh sach ===== */
router.get('/', async function (req, res, next) {
  try {
    const userFind = await user.find();
    res.render('index', { ds: userFind });
  } catch (err) {
    next(err);
  }
});

/* ===== Bai 7: them du lieu ===== */
// goi form add
router.get('/form-add', function (req, res, next) {
  res.render('form-add', {});
});

// ham them du lieu
router.post('/add', async function (req, res, next) {
  try {
    await user.create(req.body);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

/* ===== Bai 8: xoa du lieu ===== */
router.get('/form-delete/:id', async function (req, res, next) {
  try {
    await user.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

/* ===== Bai 9: cap nhat du lieu ===== */
// goi form update
router.get('/form-update/:id', async function (req, res, next) {
  try {
    const userFind = await user.findById(req.params.id);
    res.render('form-update', { user: userFind });
  } catch (err) {
    next(err);
  }
});

// goi ham update o day
router.post('/update', async function (req, res, next) {
  try {
    await user.findByIdAndUpdate(req.body.id, req.body);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
